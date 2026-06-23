import { useState, useEffect } from 'react';

export default function Nav({ activeSection, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Work' },
    { id: 'contact', label: 'Contact' },
    { id: 'signup', label: 'Broadcast' },
  ];

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__brand" onClick={() => navigate('home')}>
        <span className="nav__logo">JA</span>
        <span className="nav__name">Jordan Avery</span>
      </div>
      <button className="nav__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span className={menuOpen ? 'bar bar--open' : 'bar'} />
        <span className={menuOpen ? 'bar bar--open' : 'bar'} />
        <span className={menuOpen ? 'bar bar--open' : 'bar'} />
      </button>
      <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
        {links.map(l => (
          <li key={l.id}>
            <button
              className={`nav__link ${activeSection === l.id ? 'nav__link--active' : ''}`}
              onClick={() => { navigate(l.id); setMenuOpen(false); }}
            >{l.label}</button>
          </li>
        ))}
        <li><button className="nav__cta" onClick={() => { navigate('signup'); setMenuOpen(false); }}>Join List</button></li>
      </ul>
    </nav>
  );
}
