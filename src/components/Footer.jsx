export default function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="nav__logo">JA</span>
          <p className="footer__tagline">Designing &amp; building digital experiences since 2017</p>
        </div>
        <div className="footer__links">
          <button onClick={() => navigate('home')}>Home</button>
          <button onClick={() => navigate('projects')}>Work</button>
          <button onClick={() => navigate('contact')}>Contact</button>
          <button onClick={() => navigate('signup')}>Broadcast</button>
          <button onClick={() => navigate('admin')}>Admin</button>
        </div>
        <p className="footer__copy">© 2024 Jordan Avery · Made with ♥ in Portland</p>
      </div>
    </footer>
  );
}
