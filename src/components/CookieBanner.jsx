export default function CookieBanner({ dismissed, onAccept }) {
  return (
    <div
      className={`cookie-banner${dismissed ? " is-hidden" : ""}`}
      role="region"
      aria-label="Cookie consent"
    >
      <p className="cookie-text">
        We use cookies on this site to enhance your user experience. By clicking any link on this
        page you are giving your consent for us to set cookies.
        <a href="#" className="cookie-link">
          Learn more
        </a>
      </p>
      <button type="button" className="btn btn-outline-dark cookie-accept-btn" onClick={onAccept}>
        ACCEPT
      </button>
    </div>
  );
}
