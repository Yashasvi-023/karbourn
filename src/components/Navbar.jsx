import { PHONES_DROPDOWN_LINKS } from "../data/navigation";

export default function Navbar({ isOverLight, isDrawerOpen, onOpenDrawer }) {
  return (
    <header className={`navbar${isOverLight ? " nav-over-light" : ""}`} id="navbar">
      <div className="navbar-left">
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

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#find-model" className="nav-link">
            MODELS
          </a>
          <div className="nav-dropdown-wrap">
            <a href="#latest-additions" className="nav-link nav-dropdown-trigger" aria-haspopup="true">
              PHONES FOR SALE
              <svg className="chevron-icon" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </a>
            <div className="nav-dropdown-menu" role="menu">
              {PHONES_DROPDOWN_LINKS.map((item) => (
                <a key={item.label} href={item.href} role="menuitem">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <a href="#our-mission" className="nav-link">
            MATERIALS
          </a>
          <a href="#" className="nav-link">
            BOUTIQUE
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
        <a href="#news-events" className="nav-link">
          NEWS
        </a>
        <a href="#get-in-touch" className="nav-link">
          FIND A DEALER
        </a>
        <span className="nav-vertical-divider" aria-hidden="true" />
        <a href="#join" className="nav-link nav-contact-link">
          CONTACT US
        </a>
      </div>
    </header>
  );
}
