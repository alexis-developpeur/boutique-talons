import { useEffect, useState } from 'react';
import { categories, formatPrice, getFeaturedProducts } from '../data/products';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import ProductQuickView from '../components/ui/ProductQuickView';
import useScrollReveal from '../hooks/useScrollReveal';

const heroImages = [
  '/images/produits/imgHero1.jfif',
  '/images/produits/imgHero2.jfif',
  '/images/produits/imgHero3.jfif',
  '/images/produits/imgHero4.jfif',
  '/images/produits/imgHero5.jfif',
  '/images/produits/imgHero6.jfif',
];

export default function Home() {
  const featured = getFeaturedProducts(8);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroImages.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [heroPaused]);

  const changeHeroSlide = (offset) => {
    setActiveHeroSlide((current) => (current + offset + heroImages.length) % heroImages.length);
  };

  return (
    <div className="storefront">
      <Header />

      <main>
        <section className="editorial-hero">
          <div className="editorial-hero__glow" aria-hidden="true" />
          <div className="editorial-hero__inner">
            <div className="editorial-hero__copy">
              <p className="eyebrow hero-reveal hero-reveal--one">
                <span className="eyebrow__line" />
                L’art du talon, signé Abidjan
              </p>
              <h1 className="editorial-hero__title hero-reveal hero-reveal--two">
                L’élégance<br />
                <em>à chaque pas.</em>
              </h1>
              <p className="editorial-hero__description hero-reveal hero-reveal--three">
                Des chaussures pensées avec soin, façonnées à la main et faites pour vous accompagner longtemps.
              </p>
              <div className="editorial-hero__actions hero-reveal hero-reveal--four">
                <a className="button button--dark" href="/catalogue">
                  Découvrir la collection <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#selection">
                  Explorer la sélection <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="editorial-hero__notes hero-reveal hero-reveal--five">
                <span>Fabriqué à Abidjan</span>
                <span className="editorial-hero__note-separator" aria-hidden="true" />
                <span>Livraison en Côte d’Ivoire</span>
              </div>
            </div>

            <div
              className="editorial-hero__visual"
              role="region"
              aria-roledescription="carrousel"
              aria-label="Images de la collection Anna Talon"
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
            >
              <a className="editorial-hero__image-link" href="/catalogue" aria-label="Découvrir la collection">
                <div className="editorial-hero__image-frame">
                  {heroImages.map((image, index) => (
                    <img
                      key={image}
                      className={index === activeHeroSlide ? 'is-active' : ''}
                      src={image}
                      alt={`Modèle de talon Anna Talon, image ${index + 1} sur ${heroImages.length}`}
                      aria-hidden={index !== activeHeroSlide}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  ))}
                </div>
              </a>
              <div className="editorial-hero__slider-controls" role="group" aria-label="Commandes du carrousel">
                <button type="button" onClick={() => changeHeroSlide(-1)} aria-label="Image précédente">
                  ‹
                </button>
                <div className="editorial-hero__slider-dots">
                  {heroImages.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      className={index === activeHeroSlide ? 'is-active' : ''}
                      onClick={() => setActiveHeroSlide(index)}
                      aria-label={`Afficher l’image ${index + 1}`}
                      aria-pressed={index === activeHeroSlide}
                    />
                  ))}
                </div>
                <button type="button" onClick={() => changeHeroSlide(1)} aria-label="Image suivante">
                  ›
                </button>
              </div>
              <div className="editorial-hero__seal" aria-hidden="true">
                <span>ANNA</span>
                <span>TALON</span>
                <span className="editorial-hero__seal-star">✳</span>
              </div>
              <a className="editorial-hero__caption" href="/catalogue">
                <span>La collection Anna Talon</span>
                <span>Des talons pour chaque allure</span>
              </a>
            </div>
          </div>
          <a className="editorial-hero__scroll" href="#styles">
            <span>Défiler</span><span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="category-section" id="styles">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow__line" /> Trouvez votre allure</p>
                <h2>Un style pour <em>chaque moment.</em></h2>
              </div>
              <p className="section-heading__aside">Des lignes intemporelles, des détails qui font la différence.</p>
            </div>

            <div className="category-grid">
              {categories.map((category, index) => (
                <a className="category-tile" href="/catalogue" key={category.id} style={{ '--tile-index': index }}>
                  <span className="category-tile__number">0{index + 1}</span>
                  <span className="category-tile__name">{category.name}</span>
                  <span className="category-tile__count">{category.count} modèles</span>
                  <span className="category-tile__arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="selection-section" id="selection">
          <div className="section-shell">
            <div className="section-heading section-heading--selection">
              <div>
                <p className="eyebrow"><span className="eyebrow__line" /> Choisies pour vous</p>
                <h2>Nos pièces <em>remarquables.</em></h2>
              </div>
              <a className="text-link" href="/catalogue">Voir toute la collection <span aria-hidden="true">↗</span></a>
            </div>

            <div className="product-grid">
              {featured.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="atelier-section">
          <div className="atelier-section__ornament" aria-hidden="true">A</div>
          <div className="atelier-section__content">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> La signature Anna Talon</p>
            <h2>Le beau a encore<br /><em>le goût du fait main.</em></h2>
            <p>Chaque paire raconte un savoir-faire. Imaginée et réalisée à Abidjan, avec le souci du détail et le plaisir de bien vous chausser.</p>
            <a className="button button--light" href="/catalogue">Rencontrer la collection <span aria-hidden="true">↗</span></a>
          </div>
          <div className="atelier-section__seal" aria-hidden="true">
            <span>FAIT À LA MAIN</span>
            <span>À ABIDJAN</span>
            <span>✳</span>
          </div>
        </section>

        <section className="promise-section">
          <div className="section-shell promise-grid">
            <div className="promise-intro">
              <p className="eyebrow"><span className="eyebrow__line" /> Une maison, des attentions</p>
              <h2>Le plaisir de<br /><em>bien vous servir.</em></h2>
            </div>
            <div className="promise-item">
              <span className="promise-item__number">01</span>
              <h3>Un savoir-faire local</h3>
              <p>Des créations artisanales imaginées et réalisées à Abidjan.</p>
            </div>
            <div className="promise-item">
              <span className="promise-item__number">02</span>
              <h3>Un achat serein</h3>
              <p>Conseils personnalisés et commande facile par WhatsApp.</p>
            </div>
            <div className="promise-item">
              <span className="promise-item__number">03</span>
              <h3>À votre porte</h3>
              <p>Livraison disponible partout en Côte d’Ivoire.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ProductCard({ product, index }) {
  const [cardRef, isVisible] = useScrollReveal();
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  return (
    <article
      ref={cardRef}
      className={`product-card${isVisible ? ' is-visible' : ''}`}
      style={{ '--card-index': index }}
    >
      <div className="product-card__media">
        <button
          className="product-card__image"
          type="button"
          onClick={() => setQuickViewOpen(true)}
          aria-label={`Découvrir ${product.name}`}
        >
          <img src={product.images[0]} alt={product.name} loading="lazy" />
          {product.isSale && <span className="product-card__badge">Offre spéciale</span>}
          {product.isNew && <span className="product-card__badge product-card__badge--new">Nouveauté</span>}
        </button>
        <button
          className="product-card__quickview"
          type="button"
          onClick={() => setQuickViewOpen(true)}
          aria-label={`Découvrir ${product.name}`}
        >
          Découvrir <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="product-card__details">
        <div className="product-card__name-row">
          <h3><a href={`/produit/${product.slug}`}>{product.name}</a></h3>
          <span className="product-card__rating" aria-label={`Note ${product.rating} sur 5`}>★ {product.rating}</span>
        </div>
        <div className="product-card__price">
          <span>{formatPrice(product.price)}</span>
          {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
        </div>
      </div>
      {quickViewOpen && (
        <ProductQuickView product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </article>
  );
}
