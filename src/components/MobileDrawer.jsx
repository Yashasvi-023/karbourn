import { DRAWER_LINKS } from "../data/navigation";

export default function MobileDrawer({ isOpen, onClose }) {
  return (
    <div className={`mobile-drawer${isOpen ? " is-open" : ""}`} id="mobileDrawer" aria-hidden={!isOpen}>
      <div className="mobile-drawer-backdrop" onClick={onClose} />
      <aside className="mobile-drawer-panel">
        <div className="mobile-drawer-header">
          <span className="brand-wordmark">KARBOURÑ</span>
          <button className="drawer-close" type="button" aria-label="Close menu" onClick={onClose}>
            &times;
          </button>
        </div>
        <ul className="mobile-drawer-links">
          {DRAWER_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={onClose}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
