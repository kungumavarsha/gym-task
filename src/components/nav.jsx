import { useState } from 'react';
import { NAV_LINKS } from './utils/constants';

export default function Navbar({ activeSection, scrolled, onNavigate, onBookCall }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (target) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          FITBEGIN
        </a>

        <nav className="navbar__links" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <a
                key={item.target}
                href={`#${item.target}`}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.target);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <button type="button" className="navbar__cta" onClick={onBookCall}>
            BOOK A CALL
          </button>

          <button
            type="button"
            className="navbar__hamburger"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__drawer" role="dialog" aria-label="Mobile menu">
          <div className="container navbar__drawer-inner">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  className={`navbar__drawer-link ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.target);
                  }}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              className="navbar__drawer-cta"
              onClick={() => {
                setMobileOpen(false);
                onBookCall();
              }}
            >
              BOOK A CALL
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
