import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { colors, formatPrice, getProductBySlug, products, sizes } from '../data/products';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';

const categoryNames = {
  stilettos: 'Stilettos',
  carres: 'Talons carrés',
  compenses: 'Compensés',
  bottines: 'Bottines',
};

export default function Produit() {
  const { slug } = useParams();
  const product = getProductBySlug(slug) || products[0];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.selectedColor || product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;
  const orderMessage = [
    `Bonjour ANNA TALON, je souhaite commander ${product.name}.`,
    `Pointure : ${selectedSize || 'à confirmer'}`,
    `Couleur : ${selectedColor}`,
    `Quantité : ${quantity}`,
    `Prix unitaire : ${formatPrice(product.price)}`,
  ].join('\n');
  const whatsappUrl = `https://wa.me/2250142214264?text=${encodeURIComponent(orderMessage)}`;

  return (
    <div className="product-page">
      <Header />
      <main className="product-page__main">
        <div className="product-page__shell">
          <nav className="product-breadcrumb" aria-label="Fil d’Ariane">
            <a href="/">Accueil</a><span>/</span><a href="/catalogue">La collection</a><span>/</span><span>{product.name}</span>
          </nav>

          <section className="product-detail">
            <div className="product-gallery">
              <div className="product-gallery__main">
                <img src={product.images[activeImage]} alt={product.name} />
                {discount && <span className="product-gallery__badge">-{discount}%</span>}
              </div>
              <div className="product-gallery__thumbs" aria-label="Images du produit">
                {product.images.map((image, index) => (
                  <button
                    className={index === activeImage ? 'is-active' : ''}
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Afficher l’image ${index + 1} de ${product.name}`}
                    aria-pressed={index === activeImage}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </div>
            </div>

            <div className="product-info">
              <p className="eyebrow"><span className="eyebrow__line" /> {categoryNames[product.category] || product.category}</p>
              <h1>{product.name}</h1>
              <div className="product-info__rating"><span aria-hidden="true">★</span> {product.rating} <span>({product.reviews} avis)</span></div>
              <div className="product-info__price">
                <strong>{formatPrice(product.price)}</strong>
                {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
              </div>
              {discount && <p className="product-info__offer">Une jolie occasion : économisez {discount}% sur cette paire.</p>}
              <p className="product-info__description">{product.description}</p>

              <div className="product-option">
                <div className="product-option__heading">
                  <h2>Choisissez votre pointure</h2>
                  <span>{selectedSize ? `Pointure ${selectedSize}` : 'Guide de pointure'}</span>
                </div>
                <div className="product-sizes">
                  {sizes.map((size) => (
                    <button
                      className={selectedSize === size ? 'is-selected' : ''}
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="product-option">
                <div className="product-option__heading">
                  <h2>Couleur</h2>
                  <span>{colors.find((color) => color.id === selectedColor)?.name || selectedColor}</span>
                </div>
                <div className="product-colors">
                  {product.colors.map((colorId) => {
                    const color = colors.find((item) => item.id === colorId);
                    return (
                      <button
                        className={selectedColor === colorId ? 'is-selected' : ''}
                        key={colorId}
                        type="button"
                        style={{ '--swatch-color': color?.hex || '#a99a89' }}
                        onClick={() => setSelectedColor(colorId)}
                        aria-label={color?.name || colorId}
                        aria-pressed={selectedColor === colorId}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="product-order">
                <div className="quantity-control" aria-label="Quantité">
                  <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Diminuer la quantité">−</button>
                  <span>{quantity}</span>
                  <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="Augmenter la quantité">+</button>
                </div>
                <a className="button button--dark product-order__button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Commander sur WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="product-info__availability">
                <span aria-hidden="true" /> {product.inStock ? 'En stock · Livraison sous 3 à 5 jours' : 'Nous contacter pour la disponibilité'}
              </p>
              <div className="product-info__details">
                <span>Confection artisanale à Abidjan</span>
                <span>{product.material}</span>
                <span>Talon de {product.heelHeight} mm</span>
              </div>
            </div>
          </section>

          <section className="product-story">
            <p className="eyebrow"><span className="eyebrow__line" /> Les détails comptent</p>
            <h2>Une paire faite<br /><em>pour vous suivre.</em></h2>
            <p>{product.description}</p>
            <ul>
              {product.features?.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
