import { useState } from 'react';
import '../styles/navbar.css';

const NAV_LINKS = [
  { label: 'Home', page: 'home' },
  { label: 'Projects', page: 'projects' },
  { label: 'Skills', page: 'skills' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

function Navbar({ currentPage, onNavigate, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNavClick(page) {
    onNavigate(page);
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar__inner">

          <a
            href="#main-content"
            className="navbar__brand"
            onClick={function(e) { e.preventDefault(); handleNavClick('home'); }}
            aria-label="Qinxuan Song - go to home"
          >
            <span className="navbar__logo" aria-hidden="true">QS</span>
            <span className="navbar__brand-name">Qinxuan Song</span>
          </a>

          <nav aria-label="Main navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map(function(item) {
                var linkClass = 'navbar__link';
                if (currentPage === item.page) {
                  linkClass = 'navbar__link navbar__link--active';
                }
                return (
                  <li key={item.page}>
                    <a
                      href={'#' + item.page}
                      className={linkClass}
                      aria-current={currentPage === item.page ? 'page' : undefined}
                      onClick={function(e) { e.preventDefault(); handleNavClick(item.page); }}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar__controls">
            <button
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <button
              className={menuOpen ? 'navbar__hamburger navbar__hamburger--open' : 'navbar__hamburger'}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={toggleMenu}
            >
              <span className="navbar__hamburger-bar" aria-hidden="true"></span>
              <span className="navbar__hamburger-bar" aria-hidden="true"></span>
              <span className="navbar__hamburger-bar" aria-hidden="true"></span>
            </button>
          </div>

        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile navigation">
        <ul className={menuOpen ? 'navbar__mobile-menu navbar__mobile-menu--open' : 'navbar__mobile-menu'}>
          {NAV_LINKS.map(function(item) {
            var mobileLinkClass = 'navbar__mobile-link';
            if (currentPage === item.page) {
              mobileLinkClass = 'navbar__mobile-link navbar__mobile-link--active';
            }
            return (
              <li key={item.page}>
                <a
                  href={'#' + item.page}
                  className={mobileLinkClass}
                  aria-current={currentPage === item.page ? 'page' : undefined}
                  onClick={function(e) { e.preventDefault(); handleNavClick(item.page); }}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

    </header>
  );
}

export default Navbar;