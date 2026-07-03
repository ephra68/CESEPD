import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

const navItems = [
  { label: 'Accueil', path: '/' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Services', path: '/services' },
  { label: 'Équipe', path: '/equipe' },
  { label: 'Actualités', path: '/actualites' },
  { label: 'Réalisations', path: '/realisations' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-accent">CESEPD</span>
          <span className="logo-sub">Cabinet d'Études</span>
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`hamburger ${mobileOpen ? 'open' : ''}`} />
        </button>

        <nav className={`nav ${mobileOpen ? 'nav--open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}