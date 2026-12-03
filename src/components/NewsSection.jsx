import { NEWS_EVENTS } from "../data/newsEvents";
import { useReveal } from "../utils/useReveal";

export default function NewsSection() {
  const [sectionRevealRef, isRevealed] = useReveal(0.14);

  return (
    <section className="news-section" id="news-events" ref={sectionRevealRef}>
      <div className="container">
        <div className={`news-header reveal-block${isRevealed ? " is-revealed" : ""}`}>
          <h2 className="section-heading section-heading-white">NEWS &amp; EVENTS</h2>
          <a href="#" className="btn btn-outline-light">
            SEE ALL
          </a>
        </div>

        <div className={`news-grid${isRevealed ? " is-revealed" : ""}`}>
          {NEWS_EVENTS.map((item, idx) => (
            <a
              key={item.id}
              href="#"
              className="news-card"
              style={{ "--stagger-idx": idx }}
            >
              <img src={item.image} alt={item.alt} className="news-img" />
              <div className="news-overlay" />
              <span className="pill-tag news-kicker-pill">{item.kicker}</span>
              <div className="news-footer">
                <h3 className="news-title">{item.title}</h3>
                <span className="card-cta-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 10" fill="none">
                    <path
                      d="M1 5H14.5M14.5 5L10.5 1M14.5 5L10.5 9"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
