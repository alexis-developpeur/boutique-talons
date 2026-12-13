import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { categories, formatPrice } from '../../data/products';

export default function ProductQuickView({ product, onClose }) {
  const closeButtonRef = useRef(null);
  const categoryName = categories.find(category => category.id === product.category)?.name || 'La collection';

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div className="product-quickview">
      <button
        className="product-quickview__backdrop"
        type="button"
        onClick={onClose}
        aria-label="Fermer la fenêtre du produit"
      />
      <section
        className="product-quickview__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-quickview-title"
      >
        <button
          ref={closeButtonRef}
          className="product-quickview__close"
          type="button"
          onClick={onClose}
          aria-label="Fermer"
        >
          ×
        </button>
        <div className="product-quickview__image">
          <img src={product.images[0]} alt={product.name} />
        </div>
        <div className="product-quickview__content">
          <p className="eyebrow"><span className="eyebrow__line" /> {categoryName}</p>
          <h2 id="product-quickview-title">{product.name}</h2>
          <p className="product-quickview__rating">
            <span aria-hidden="true">★</span> {product.rating} <span>({product.reviews} avis)</span>
          </p>
          <div className="product-quickview__price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <p className="product-quickview__description">{product.description}</p>
          <div className="product-quickview__actions">
            <a
              className="product-quickview__details"
              href={`/produit/${product.slug}`}
              onClick={onClose}
            >
              Voir la fiche complète <span aria-hidden="true">↗</span>
            </a>
            <button type="button" className="product-quickview__continue" onClick={onClose}>
              Continuer mes achats
            </button>
          </div>
        </div>
      </section>
    </div>,
    document.body
  );
}
