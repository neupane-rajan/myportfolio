import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

const navItems = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'work', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'explorations', label: 'Explorations', to: '/explorations' },
  { id: 'contact', label: 'Contact', accent: true },
];

export function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const sectionHref = (id) => (isHome ? `#${id}` : `/#${id}`);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-brand" onClick={closeMenu}>
          {siteData.name}
        </Link>

        <div className="header-controls">
          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__links">
              {navItems.map((item) => (
                <li key={item.id}>
                  {item.to ? (
                    <Link to={item.to} className="site-nav__link">
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      className={`site-nav__link${
                        item.accent ? ' site-nav__link--accent' : ''
                      }`}
                      href={sectionHref(item.id)}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            }
            title={
              theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            }
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile primary"
        hidden={!menuOpen}
      >
        <div className="container">
          <ul className="mobile-nav__links">
            {navItems.map((item) => (
              <li key={item.id}>
                {item.to ? (
                  <Link
                    to={item.to}
                    className="mobile-nav__link"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    className="mobile-nav__link"
                    href={sectionHref(item.id)}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
