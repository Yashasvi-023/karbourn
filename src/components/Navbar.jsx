export default function Navbar({ isOverLight, isDrawerOpen, onOpenDrawer }) {
  return (
    <header className={`navbar${isOverLight ? " nav-over-light" : ""}`} id="navbar">
      <div className="navbar-left">
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#find-model" className="nav-link">
            MODELS
          </a>
          <a href="#latest-additions" className="nav-link">
            LATEST ADDITIONS
          </a>
        </nav>
      </div>

      <a href="#hero" className="navbar-brand" aria-label="KARBOURÑ Home">
        <svg className="brand-wings brand-wings-left" viewBox="0 0 28 14" fill="none" aria-hidden="true">
          <line x1="0" y1="2" x2="28" y2="2" stroke="currentColor" strokeWidth="0.9" />
          <line x1="4" y1="7" x2="28" y2="7" stroke="currentColor" strokeWidth="0.9" />
          <line x1="8" y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <span className="brand-wordmark">KARBOURÑ</span>
        <svg className="brand-wings brand-wings-right" viewBox="0 0 28 14" fill="none" aria-hidden="true">
          <line x1="0" y1="2" x2="28" y2="2" stroke="currentColor" strokeWidth="0.9" />
          <line x1="0" y1="7" x2="24" y2="7" stroke="currentColor" strokeWidth="0.9" />
          <line x1="0" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </a>

      <div className="navbar-right">
        <a href="#about-us" className="nav-link">
          ABOUT US
        </a>
        <a href="#news-events" className="nav-link">
          NEWS
        </a>
        <span className="nav-vertical-divider" aria-hidden="true" />
        <a href="#contact-us" className="nav-link nav-contact-link">
          CONTACT US
        </a>
        <button
          className="hamburger-btn"
          id="hamburgerBtn"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          onClick={onOpenDrawer}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
