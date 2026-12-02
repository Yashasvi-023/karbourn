import { EDITION_SPECS } from "../data/heroSlides";

export default function EditionModal({ editionName, onClose }) {
  const isOpen = Boolean(editionName);
  const info =
    EDITION_SPECS[editionName] || EDITION_SPECS["Sovereign 16 - Emperor Signature"];

  return (
    <div className={`edition-modal${isOpen ? " is-open" : ""}`} aria-hidden={!isOpen}>
      <div className="edition-modal-backdrop" onClick={onClose} />
      <div
        className="edition-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editionModalTitle"
      >
        <button
          type="button"
          className="edition-modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        <span className="edition-modal-kicker">KARBOURÑ ATELIER SPECIFICATION</span>
        <h3 className="edition-modal-title" id="editionModalTitle">
          KARBOURÑ {editionName || "Sovereign 16 - Emperor Signature"}
        </h3>
        <p className="edition-modal-desc">{info.desc}</p>
        <div className="edition-specs-grid">
          {info.specs.map(([label, value]) => (
            <div key={label} className="spec-cell">
              <span className="spec-label">{label}</span>
              <span className="spec-value">{value}</span>
            </div>
          ))}
        </div>
        <div className="btn-group">
          <a href="#join" className="btn btn-slate" onClick={onClose}>
            INQUIRE ATELIER
          </a>
          <button type="button" className="btn btn-outline-dark" onClick={onClose}>
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
