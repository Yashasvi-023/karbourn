import { useEffect, useState, useCallback } from "react";
import { HERO_SLIDES } from "../data/heroSlides";

const SLIDE_INTERVAL_MS = 5500;

export default function HeroCarousel({ onDiscoverEdition, cookieDismissed }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  const goToSlide = useCallback((index) => {
    setCurrentSlide((index + HERO_SLIDES.length) % HERO_SLIDES.length);
    setAnimationKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      setAnimationKey((prev) => prev + 1);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, animationKey]);

  const handleDiscoverClick = (e, edition) => {
    e.preventDefault();
    onDiscoverEdition(edition);
  };

  return (
    <section
      className={`hero${isPaused ? " is-paused" : ""}`}
      id="hero"
      aria-label="Featured Bespoke Phones"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-slides">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <article key={slide.id} className={`hero-slide${isActive ? " is-active" : ""}`}>
              <img src={slide.image} alt={slide.alt} className="hero-bg" />
              <div className="hero-scrim" />
              <div className="hero-content">
                <h1 className="hero-title">{slide.title}</h1>
                <a
                  href="#"
                  className="btn btn-slate hero-cta"
                  onClick={(e) => handleDiscoverClick(e, slide.edition)}
                >
                  DISCOVER NOW
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div
        className={`hero-indicators${cookieDismissed ? " cookie-dismissed" : ""}`}
        role="tablist"
        aria-label="Hero slide pagination"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              className={`hero-dash${isActive ? " is-active" : ""}`}
              aria-label={`Show slide ${idx + 1}`}
              role="tab"
              aria-selected={isActive}
              onClick={() => goToSlide(idx)}
            >
              <span key={isActive ? `fill-${animationKey}` : `idle-${idx}`} className="hero-dash-fill" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
