import { useEffect, useState, useCallback } from "react";
import { HERO_SLIDES } from "../data/heroSlides";

const SLIDE_INTERVAL_MS = 10000;

export default function HeroCarousel({ onDiscoverEdition, cookieDismissed }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);

  const goToSlide = useCallback((index) => {
    setCurrentSlide((index + HERO_SLIDES.length) % HERO_SLIDES.length);
    setAnimationKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      setAnimationKey((prev) => prev + 1);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [animationKey]);

  const handleDiscoverClick = (e, edition) => {
    e.preventDefault();
    onDiscoverEdition(edition);
  };

  return (
    <section className="hero" id="hero" aria-label="Featured Bespoke Phones">
      <div className="hero-slides">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <article key={slide.id} className={`hero-slide${isActive ? " is-active" : ""}`}>
              <img src={slide.image} alt={slide.alt} className="hero-bg" />
              <div className="hero-scrim" />
              <div className="hero-content">
                <span className="hero-price">FROM {slide.price}</span>
                <h1 className="hero-title">{slide.title}</h1>
                <a
                  href="#"
                  className="btn hero-cta"
                  onClick={(e) => handleDiscoverClick(e, slide.edition)}
                >
                  <span>DISCOVER NOW</span>
                  <svg className="hero-cta-arrow" viewBox="0 0 16 10" fill="none" aria-hidden="true">
                    <path
                      d="M1 5H14.5M14.5 5L10.5 1M14.5 5L10.5 9"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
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
