import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { formatPrice, categories, colors, products } from '../data/products';
import { useCart } from '../context/CartContext';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import ProductQuickView from '../components/ui/ProductQuickView';
import useScrollReveal from '../hooks/useScrollReveal';

function normalizeSearchText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export default function Catalogue() {
  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get('q') || '').trim();
  const [quickViewProduct, setQuickViewProduct] = React.useState(null);

  // Filtres par défaut
  const [filters, setFilters] = React.useState({
    category: '',
    color: '',
    minPrice: 0,
    maxPrice: 999999,
    minHeel: 0,
    maxHeel: 999,
  });

  // Produits filtrés
  const filteredProducts = React.useMemo(() => {
    let result = products;

    if (searchQuery) {
      const normalizedQuery = normalizeSearchText(searchQuery);
      result = result.filter((product) => {
        const categoryName = categories.find(category => category.id === product.category)?.name || '';
        const searchableText = [
          product.name,
          product.category,
          categoryName,
          product.description,
          ...(product.tags || []),
        ].join(' ');

        return normalizeSearchText(searchableText).includes(normalizedQuery);
      });
    }

    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }

    if (filters.color) {
      result = result.filter(p => p.colors && p.colors.includes(filters.color));
    }

    if (filters.minPrice > 0) {
      result = result.filter(p => p.price >= filters.minPrice);
    }

    if (filters.maxPrice < 999999) {
      result = result.filter(p => p.price <= filters.maxPrice);
    }

    if (filters.minHeel >= 0 && filters.maxHeel <= 999) {
      result = result.filter(p => p.heelHeight >= filters.minHeel && p.heelHeight <= filters.maxHeel);
    }

    return result;
  }, [filters, searchQuery]);

  const total = filteredProducts.length;
  const productGroups = React.useMemo(() => {
    const groups = categories
      .map(category => ({
        id: category.id,
        name: category.name,
        products: filteredProducts.filter(product => product.category === category.id),
      }))
      .filter(group => group.products.length > 0);

    const categoryIds = new Set(categories.map(category => category.id));
    const uncategorizedProducts = filteredProducts.filter(product => !categoryIds.has(product.category));

    if (uncategorizedProducts.length > 0) {
      groups.push({
        id: 'other',
        name: 'Autres modèles',
        products: uncategorizedProducts,
      });
    }

    return groups;
  }, [filteredProducts]);

  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value === '' ? '' : value === 'all' ? '' : value,
    }));
  };

  return (
    <div className="catalog-page">
      <Header />

      {/* Section Filtres */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="catalog-intro">
            <p className="eyebrow"><span className="eyebrow__line" /> La collection Anna Talon</p>
            <h1>Le détail fait <em>l’allure.</em></h1>
            <p>Découvrez des chaussures artisanales pensées pour accompagner tous vos moments.</p>
          </div>
          <div className="catalog-layout">

            <aside className="catalog-filters">
              <h2>Affiner votre recherche</h2>

              {/* Catégories */}
              <div className="catalog-filter-group">
                <h3 className="text-sm font-medium text-gray-600 mb-3">Catégories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.id} className={`flex items-center gap-2 cursor-pointer select-none ${filters.category === cat.id ? 'text-primary font-medium' : 'text-gray-600'}`}>
                      <input
                        type="radio"
                        name="category"
                        value={cat.id}
                        checked={filters.category === cat.id}
                        onChange={handleFilterChange}
                        className="w-4 h-4 rounded border-primary cursor-pointer"
                      />
                      <span>{cat.name}</span>
                      <span className="text-xs ml-auto">{cat.count} produits</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Couleurs */}
              <div className="catalog-filter-group">
                <h3 className="text-sm font-medium text-gray-600 mb-3">Couleur</h3>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <label key={color.id} className={`flex items-center gap-2 cursor-pointer select-none ${filters.color === color.id ? 'text-primary' : 'text-gray-500'}`}>
                      <input
                        type="radio"
                        name="color"
                        value={color.id}
                        checked={filters.color === color.id}
                        onChange={handleFilterChange}
                        className="w-4 h-4 rounded border cursor-pointer"
                      />
                      <span
                        style={{ backgroundColor: color.hex, width: '20px', height: '20px', borderRadius: '50%' }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Prix */}
              <div className="catalog-filter-group">
                <h3 className="text-sm font-medium text-gray-600 mb-3">Prix</h3>
                <div className="catalog-filter-fields">
                  <div>
                    <span className="text-xs text-gray-500">Min</span>
                    <input
                      type="number"
                      name="minPrice"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      className="w-full px-3 py-2 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      min={0}
                      max={999999}
                      step={1000}
                    />
                    <span className="text-primary font-medium">{formatPrice(filters.minPrice)}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Max</span>
                    <input
                      type="number"
                      name="maxPrice"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      className="w-full px-3 py-2 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      min={0}
                      max={999999}
                      step={1000}
                    />
                    <span className="text-primary font-medium">{formatPrice(filters.maxPrice)}</span>
                  </div>
                </div>
              </div>

              {/* Hauteur du talon */}
              <div className="catalog-filter-group">
                <h3 className="text-sm font-medium text-gray-600 mb-3">Hauteur du talon</h3>
                <div className="catalog-filter-fields">
                  <div>
                    <span className="text-xs text-gray-500">Min</span>
                    <input
                      type="number"
                      name="minHeel"
                      value={filters.minHeel}
                      onChange={handleFilterChange}
                      className="w-full px-3 py-2 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      min={0}
                      max={999}
                      step={5}
                    />
                    <span className="text-primary font-medium">{filters.minHeel} mm</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Max</span>
                    <input
                      type="number"
                      name="maxHeel"
                      value={filters.maxHeel}
                      onChange={handleFilterChange}
                      className="w-full px-3 py-2 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      min={0}
                      max={999}
                      step={5}
                    />
                    <span className="text-primary font-medium">{filters.maxHeel} mm</span>
                  </div>
                </div>
              </div>

              {/* Bouton réinitialiser */}
              <div className="catalog-filter-reset">
                <a
                  href="#"
                  onClick={() => {
                    setFilters({
                      category: '',
                      color: '',
                      minPrice: 0,
                      maxPrice: 999999,
                      minHeel: 0,
                      maxHeel: 999,
                    });
                  }}
                  className="text-sm text-primary hover:text-primary-dark underline"
                >
                  Réinitialiser tous les filtres
                </a>
              </div>
            </aside>

            {/* Grille Produits */}
            <main className="catalog-results">
              <div className="catalog-results__heading flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">
                  {searchQuery
                    ? `« ${searchQuery} » · ${total} résultat${total !== 1 ? 's' : ''}`
                    : `${total} résultat${total !== 1 ? 's' : ''} trouvés`}
                </h2>
              </div>

              <div className="catalog-product-groups">
                {productGroups.length === 0 ? (
                  <p className="catalog-empty-results">Aucun talon ne correspond à votre recherche.</p>
                ) : (
                  productGroups.map((group) => (
                    <section className="catalog-product-group" key={group.id}>
                      <div className="catalog-product-group__heading">
                        <h3>{group.name}</h3>
                        <span>{group.products.length} modèle{group.products.length !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="catalog-product-grid">
                        {group.products.map((product, index) => (
                          <ProductCardCatalogue
                            key={product.id}
                            product={product}
                            index={index}
                            onQuickView={setQuickViewProduct}
                          />
                        ))}
                      </div>
                    </section>
                  ))
                )}
              </div>
            </main>

          </div>

        </div>

      </section>

      {quickViewProduct && (
        <ProductQuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

      <Footer />
    </div>
  );
}

function ProductCardCatalogue({ product, index, onQuickView }) {
  const { addItem } = useCart();
  const [added, setAdded] = React.useState(false);
  const [cardRef, isVisible] = useScrollReveal();
  const categoryNames = {
    'stilettos': 'Stilettos',
    'carres': 'Talons Carrés',
    'compenses': 'Compensés',
    'bottines': 'Bottines',
  };

  return (
    <article
      ref={cardRef}
      className={`product-card catalog-product-card${isVisible ? ' is-visible' : ''}`}
      style={{ '--card-index': index }}
    >
      <div className="product-card__media">
        <button
          className="product-card__image"
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Découvrir ${product.name}`}
        >
          <img src={product.images[0]} alt={product.name} loading="lazy" />
          {product.isSale && (
            <span className="product-card__badge">
              -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
            </span>
          )}
          {product.isNew && <span className="product-card__badge product-card__badge--new">Nouveauté</span>}
        </button>
        <button
          className="product-card__quickview"
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Découvrir ${product.name}`}
        >
          Découvrir <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="product-card__details">
        <div className="product-card__name-row">
          <h3><a href={`/produit/${product.slug}`}>{product.name}</a></h3>
          <span className="product-card__rating" aria-label={`Note ${product.rating} sur 5`}>
            ★ {product.rating} <span className="catalog-product-card__reviews">({product.reviews})</span>
          </span>
        </div>
        <div className="product-card__price">
          <span>{formatPrice(product.price)}</span>
          {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
        </div>
        <div className="catalog-product-card__category">{categoryNames[product.category]}</div>
        <a
          href={`/produit/${product.slug}`}
          className="catalog-product-card__details-link"
        >
          Voir détails <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="catalog-product-card__add-to-cart"
          onClick={() => {
            addItem(product, 1, '', product.selectedColor || product.colors?.[0] || '');
            setAdded(true);
          }}
          aria-live="polite"
        >
          {added ? 'Ajouté au panier' : 'Ajouter au panier'}
        </button>
      </div>
    </article>
  );
}