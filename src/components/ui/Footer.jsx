export default function Footer() {
  return (
    <footer className="store-footer">
      <div className="store-footer__main">
        <div className="store-footer__brand">
          <a className="store-footer__wordmark" href="/">ANNA TALON<span>✳</span></a>
          <p>La beauté du geste, le plaisir de marcher.</p>
        </div>
        <div className="store-footer__column">
          <h2>La maison</h2>
          <a href="/">Accueil</a>
          <a href="/catalogue">La collection</a>
          <a href="https://wa.me/2250142214264" target="_blank" rel="noopener noreferrer">Nous contacter</a>
        </div>
        <div className="store-footer__column">
          <h2>Nos attentions</h2>
          <span>Création artisanale à Abidjan</span>
          <span>Livraison en Côte d’Ivoire</span>
          <span>Conseils personnalisés</span>
        </div>
        <a className="store-footer__contact" href="https://wa.me/2250142214264" target="_blank" rel="noopener noreferrer">
          <span>Une question ? Parlons-en.</span>
          <strong>Écrivez-nous sur WhatsApp <span aria-hidden="true">↗</span></strong>
        </a>
      </div>
      <div className="store-footer__bottom">
        <span>© {new Date().getFullYear()} ANNA TALON</span>
        <span>Créé avec soin à Abidjan, Côte d’Ivoire</span>
      </div>
    </footer>
  );
}
