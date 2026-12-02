import { useRef, useState, useEffect, useCallback } from "react";
import { LATEST_ADDITIONS } from "../data/latestAdditions";

export default function LatestAdditions({ sectionRef }) {
  const trackOuterRef = useRef(null);
  const [thumbStyle, setThumbStyle] = useState({
    width: "16%",
    transform: "translateX(0%)",
  });

  const updateProgress = useCallback(() => {
    const el = trackOuterRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setThumbStyle({ width: "100%", transform: "translateX(0)" });
      return;
    }

    const visibleRatio = el.clientWidth / el.scrollWidth;
    const thumbWidthPct = Math.max(15, visibleRatio * 100);
    const progress = el.scrollLeft / maxScroll;
    const travelPct = (100 - thumbWidthPct) * progress;

    setThumbStyle({
      width: `${thumbWidthPct}%`,
      transform: `translateX(${(travelPct / thumbWidthPct) * 100}%)`,
    });
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  const scrollTrack = (direction) => {
    const el = trackOuterRef.current;
    if (!el) return;
    const step = Math.min(430, el.clientWidth * 0.75);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="latest-section" id="latest-additions" ref={sectionRef}>
      <div className="container latest-header">
        <h2 className="section-heading section-heading-dark">LATEST ADDITIONS</h2>
        <div className="carousel-arrows">
          <button
            className="arrow-btn"
            type="button"
            aria-label="Previous additions"
            onClick={() => scrollTrack(-1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <button
            className="arrow-btn"
            type="button"
            aria-label="Next additions"
            onClick={() => scrollTrack(1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
        </div>
      </div>

      <div className="latest-track-outer" ref={trackOuterRef} onScroll={updateProgress}>
        <div className="latest-track">
          {LATEST_ADDITIONS.map((item) => (
            <a key={item.id} href="#" className="addition-card">
              <img src={item.image} alt={item.alt} className="addition-img" />
              <div className="addition-tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="pill-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="addition-overlay" />
              <h3 className="addition-title">{item.title}</h3>
            </a>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="latest-progress-track">
          <div className="latest-progress-thumb" style={thumbStyle} />
        </div>
      </div>
    </section>
  );
}
