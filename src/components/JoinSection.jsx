import { CONTACT_DETAILS } from "../data/contactDetails";
import { useReveal } from "../utils/useReveal";

export default function JoinSection() {
  const [innerRef, isRevealed] = useReveal(0.18);

  return (
    <section className="join-section" id="contact-us">
      <div ref={innerRef} className={`container join-inner reveal-block${isRevealed ? " is-revealed" : ""}`}>
        <h2 className="section-heading section-heading-xl">CONTACT US</h2>
        <p className="section-subcopy">
          Reach our private concierge directly to commission your bespoke KARBOURÑ device.
        </p>

        <div className="contact-details-grid">
          {CONTACT_DETAILS.map((item) => (
            <div key={item.label} className="contact-detail-card">
              <span className="contact-detail-label">{item.label}</span>
              {item.href ? (
                <a href={item.href} className="contact-detail-value contact-detail-link">
                  {item.value}
                </a>
              ) : (
                <span className="contact-detail-value">{item.value}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
