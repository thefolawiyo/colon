import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ColonLogo } from './ColonLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/', matchPrefix: '/' },
  { label: 'About Us', to: '/about', matchPrefix: '/about' },
  { label: 'Projects', to: '/projects', matchPrefix: '/project' },
  { label: 'Services', to: '/services', matchPrefix: '/services' },
  { label: 'News', to: '/blog', matchPrefix: '/blog' },
  { label: 'Contact', to: '/contact', matchPrefix: '/contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    if (!location.hash) {
      setScrolled(false);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // All 10 routes open with an E-Embassy full-bleed dark-scrim hero:
  // transparent header + smoked .glass-dark center capsule at top,
  // smoothly transitioning on scroll into E-Embassy's full-width frosted .glass header.
  const onHeroGlass = !scrolled;

  const isItemActive = (matchPrefix: string) => {
    if (matchPrefix === '/') {
      return location.pathname === '/';
    }
    if (matchPrefix === '/blog') {
      return location.pathname.startsWith('/blog') || location.pathname.startsWith('/news');
    }
    return location.pathname.startsWith(matchPrefix);
  };

  return (
    <header className={`navbar ${onHeroGlass ? 'navbar--hero' : 'navbar--scrolled'}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="Colon Home">
          <span className="navbar__logo-badge">
            <ColonLogo />
          </span>
          <span className="navbar__logo-wordmark">Colon</span>
        </Link>

        <nav
          className={`navbar__capsule ${onHeroGlass ? 'glass-dark' : 'glass'}`}
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item.matchPrefix);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="navbar__cta-wrap">
          <Link
            to="/services#project-inquiry"
            className={onHeroGlass ? 'navbar__ghost-btn' : 'btn-white-pill'}
          >
            Get a Quote
          </Link>
          <Link
            to="/contact"
            className={onHeroGlass ? 'btn-glass-white' : 'btn-orange btn-md-primary'}
          >
            Schedule a Call
          </Link>
        </div>

        <button
          type="button"
          className="navbar__hamburger"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-wrap">
          <nav className="navbar__mobile-drawer glass-frost-dark" aria-label="Mobile Navigation">
            <div className="navbar__mobile-links">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item.matchPrefix);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`navbar__mobile-link ${active ? 'navbar__mobile-link--active' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="navbar__mobile-actions">
              <Link to="/services#project-inquiry" className="btn-glass-dark">
                Get a Quote
              </Link>
              <Link to="/contact" className="btn-orange">
                Schedule a Call
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
