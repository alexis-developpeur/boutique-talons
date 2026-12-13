import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { formatPrice, generateCartWhatsAppUrl } from '../../data/products';
import { useCart } from '../../context/CartContext';

export default function Header() {
  const { state, updateQty, removeItem, clearCart } = useCart();
  const [searchParams] = useSearchParams();
  const [cartOpen, setCartOpen] = useState(false);
  const itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
  const shippingThreshold = 150000;
  const qualifiesForFreeShipping = state.total >= shippingThreshold;
  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    if (!cartOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setCartOpen(false);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [cartOpen]);

  return (
    <>
      <header className="store-header">
        <div className="store-header__inner">
          <a className="brand-mark" href="/" aria-label="Anna Talon, accueil">
            <span className="brand-mark__monogram">A</span>
            <span className="brand-mark__wording">
              <strong>ANNA TALON</strong>
              <small>Maison de chaussures · Abidjan</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navigation principale">
            <a href="/">Accueil</a>
            <a href="/catalogue">La collection</a>
            <a href="/#styles">Nos styles</a>
          </nav>

          <form className="header-search" action="/catalogue" method="get" role="search">
            <label className="header-search__label" htmlFor="header-search-input">Recherche</label>
            <input
              id="header-search-input"
              type="search"
              name="q"
              placeholder="Recherche"
              defaultValue={searchQuery}
              autoComplete="off"
            />
            <button type="submit" aria-label="Rechercher">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </button>
          </form>

          <div className="store-header__actions">
            <a className="header-contact" href="https://wa.me/2250142214264" target="_blank" rel="noopener noreferrer">
              <span className="header-contact__dot" aria-hidden="true" />
              Nous contacter
            </a>
            <button
              className="header-bag"
              type="button"
              onClick={() => setCartOpen(true)}
              aria-expanded={cartOpen}
              aria-controls={cartOpen ? 'cart-drawer' : undefined}
              aria-label={`Ouvrir le panier, ${itemCount} article${itemCount === 1 ? '' : 's'}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 8h14l1 12H4L5 8Z" />
                <path d="M9 9V6a3 3 0 0 1 6 0v3" />
              </svg>
              <span>Panier</span>
              <span className="header-bag__count">{itemCount}</span>
            </button>
            <details className="mobile-menu">
              <summary aria-label="Ouvrir le menu de navigation">
                <span />
                <span />
              </summary>
              <nav aria-label="Navigation mobile">
                <a href="/">Accueil</a>
                <a href="/catalogue">La collection</a>
                <a href="/#styles">Nos styles</a>
                <a href="https://wa.me/2250142214264" target="_blank" rel="noopener noreferrer">Nous contacter</a>
              </nav>
            </details>
          </div>
        </div>
      </header>

      {cartOpen && (
        <div className="cart-drawer">
          <button
            className="cart-drawer__backdrop"
            type="button"
            aria-label="Fermer le panier"
            onClick={() => setCartOpen(false)}
          />
          <aside
            className="cart-drawer__panel"
            id="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
          >
            <div className="cart-drawer__header">
              <div className="cart-drawer__heading">
                <p className="eyebrow"><span className="eyebrow__line" /> Votre sélection</p>
                <h2 id="cart-drawer-title">Mon panier <span>({itemCount})</span></h2>
              </div>
              <div className="cart-drawer__header-actions">
                {state.items.length > 0 && (
                  <button className="cart-drawer__clear" type="button" onClick={clearCart}>
                    Vider
                  </button>
                )}
                <button
                  className="cart-drawer__close"
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Fermer le panier"
                >
                  ×
                </button>
              </div>
            </div>

            {state.items.length === 0 ? (
              <div className="cart-drawer__empty">
                <p>Votre panier est vide pour le moment.</p>
                <a href="/catalogue" onClick={() => setCartOpen(false)}>Découvrir la collection <span aria-hidden="true">↗</span></a>
              </div>
            ) : (
              <>
                <div className="cart-drawer__items">
                  {state.items.map((item) => (
                    <article
                      className="cart-drawer__item"
                      key={`${item.id}-${item.size}-${item.color}`}
                    >
                      <img src={item.image} alt={item.name} />
                      <div className="cart-drawer__item-info">
                        <h3>{item.name}</h3>
                        <p>{item.size || 'Pointure à confirmer'} · {item.color || 'Couleur à confirmer'}</p>
                        <strong>{item.quantity} × {formatPrice(item.price)}</strong>
                        <div className="cart-drawer__item-actions">
                          <div className="cart-drawer__quantity" aria-label={`Quantité pour ${item.name}`}>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, item.quantity - 1, item.size, item.color)}
                              disabled={item.quantity <= 1}
                              aria-label={`Diminuer la quantité de ${item.name}`}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, item.quantity + 1, item.size, item.color)}
                              aria-label={`Augmenter la quantité de ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                          <button
                            className="cart-drawer__remove"
                            type="button"
                            onClick={() => removeItem(item.id, item.size, item.color)}
                          >
                            Retirer
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="cart-drawer__footer">
                  <div className="cart-drawer__total">
                    <span>Sous-total</span>
                    <strong>{formatPrice(state.total)}</strong>
                  </div>
                  <div className="cart-drawer__shipping">
                    <span>Livraison</span>
                    <strong>{qualifiesForFreeShipping ? 'Offerte' : 'À confirmer'}</strong>
                  </div>
                  <p className="cart-drawer__shipping-note">
                    {qualifiesForFreeShipping
                      ? 'La livraison est offerte pour votre commande.'
                      : `Livraison offerte dès ${formatPrice(shippingThreshold)}.`}
                  </p>
                  <a
                    className="cart-drawer__checkout"
                    href={generateCartWhatsAppUrl(state.items)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      <strong>Commander sur WhatsApp</strong>
                      <small>+225 01 42 21 42 64</small>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a className="cart-drawer__continue" href="/catalogue" onClick={() => setCartOpen(false)}>
                    Continuer mes achats
                  </a>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
