import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/theme/useTheme';
import { SearchBox } from './SearchBox';

const NAV = [
  { to: '/', label: 'Hem', end: true },
  { to: '/weather', label: 'Väder' },
  { to: '/events', label: 'Event' },
  { to: '/traffic', label: 'Trafik' },
  { to: '/news', label: 'Nyheter' },
  { to: '/about', label: 'Om oss' },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Hoppa till innehåll
      </a>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Gävle Live – startsida">
          <span className="brand-mark" aria-hidden="true">GL</span>
          <span className="brand-name">Gävle Live</span>
        </Link>

        <nav className="main-nav" aria-label="Huvudnavigering">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="header-search"><SearchBox compact placeholder="Sök…" /></div>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Byt till ljust läge' : 'Byt till mörkt läge'}
            title={theme === 'dark' ? 'Ljust läge' : 'Mörkt läge'}
          >
            {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Stäng meny' : 'Öppna meny'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobilnavigering">
          <div className="container">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                {item.label}
              </NavLink>
            ))}
            <div className="mobile-search"><SearchBox placeholder="Sök i Gävle Live…" /></div>
          </div>
        </nav>
      )}
    </header>
  );
}
