import { useRef } from "react";
import { LATEST_ADDITIONS } from "../data/latestAdditions";
import { useReveal } from "../utils/useReveal";

const MARQUEE_DURATION_MS = 28000;
const STEP_MS = MARQUEE_DURATION_MS / LATEST_ADDITIONS.length;

function AdditionCard({ item, isDuplicate = false }) {
  return (
    <a
      href="#find-model"
      className="addition-card"
      aria-hidden={isDuplicate || undefined}
      tabIndex={isDuplicate ? -1 : undefined}
    >
      <img src={item.image} alt={isDuplicate ? "" : item.alt} className="addition-img" />
      <div className="addition-top-row">
        <div className="addition-tags">
          {item.tags.map((tag) => (
            <span key={tag} className="pill-tag">
              {tag}
            </span>
          ))}
        </div>
        <span className="pill-tag pill-price">{item.price}</span>
      </div>
      <div className="addition-overlay" />
      <div className="addition-footer">
        <div className="addition-meta">
          <span className="addition-subtitle">{item.subtitle}</span>
          <h3 className="addition-title">{item.title}</h3>
        </div>
        <span className="addition-cta-icon" aria-hidden="true">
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
  );
}

export default function LatestAdditions({ sectionRef }) {
  const trackRef = useRef(null);
  const [headerRef, isHeaderRevealed] = useReveal(0.2);

  const nudgeMarquee = (direction) => {
    const el = trackRef.current;
    if (!el || typeof el.getAnimations !== "function") return;
    const anim = el.getAnimations()[0];
    if (!anim || anim.currentTime == null) return;
    const current = Number(anim.currentTime);
    anim.currentTime =
      (((current + direction * STEP_MS) % MARQUEE_DURATION_MS) + MARQUEE_DURATION_MS) %
      MARQUEE_DURATION_MS;
  };

  return (
    <section className="latest-section" id="latest-additions" ref={sectionRef}>
      <div
        ref={headerRef}
        className={`container latest-header reveal-block${isHeaderRevealed ? " is-revealed" : ""}`}
      >
        <h2 className="section-heading section-heading-dark">LATEST ADDITIONS</h2>
        <div className="carousel-arrows">
          <button
            className="arrow-btn"
            type="button"
            aria-label="Previous additions"
            onClick={() => nudgeMarquee(-1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <button
            className="arrow-btn"
            type="button"
            aria-label="Next additions"
            onClick={() => nudgeMarquee(1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
        </div>
      </div>

      <div className="latest-track-outer">
        <div className="latest-track" ref={trackRef}>
          <div className="latest-track-group">
            {LATEST_ADDITIONS.map((item) => (
              <AdditionCard key={`a-${item.id}`} item={item} />
            ))}
          </div>
          <div className="latest-track-group" aria-hidden="true">
            {LATEST_ADDITIONS.map((item) => (
              <AdditionCard key={`b-${item.id}`} item={item} isDuplicate />
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="latest-progress-track">
          <div className="latest-progress-thumb" />
        </div>
      </div>
    </section>
  );
}
