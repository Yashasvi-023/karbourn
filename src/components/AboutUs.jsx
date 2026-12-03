import { useReveal } from "../utils/useReveal";

const ATELIER_PILLARS = [
  {
    code: "01",
    title: "Aerospace Forged Carbon",
    copy: "Every monocoque shell is compression-molded from high-density carbon fiber, yielding a singular marbled grain that is never repeated across two devices.",
  },
  {
    code: "02",
    title: "Grade-5 Titanium & Precious Inlays",
    copy: "Frames and optical bezels are CNC-milled from solid Ti-6Al-4V billet and hand-finished with brushed 24K gold, sapphire crystal, or ceramic shielding.",
  },
  {
    code: "03",
    title: "Numbered Private Commissions",
    copy: "Built strictly to order in limited allocations and One-of-One editions, complete with serialized engraving and dedicated concierge support across India.",
  },
];

export default function AboutUs() {
  const [sectionRef, isRevealed] = useReveal(0.14);

  return (
    <section className="about-section" id="about-us" ref={sectionRef}>
      <div className="container">
        <div className={`about-grid${isRevealed ? " is-revealed" : ""}`}>
          <div className={`about-story reveal-block${isRevealed ? " is-revealed" : ""}`}>
            <h2 className="section-heading section-heading-xl">ABOUT KARBOURÑ</h2>
            <p className="about-lead">
              KARBOURÑ is an independent luxury hardware atelier transforming flagship smartphones
              into numbered objects of permanence.
            </p>
            <p className="about-body">
              Mass-market flagships are designed to be replaced; KARBOURÑ commissions are engineered
              to be collected. Working with aerospace composites, solid titanium billets, and
              precious-metal accents, our craftsmen re-architect every external surface while
              preserving uncompromised flagship performance, wireless connectivity, and hardware
              security inside.
            </p>
            <div className="about-cta-row">
              <a href="#find-model" className="btn btn-slate">
                EXPLORE MODELS
              </a>
              <a href="#contact-us" className="btn btn-outline-dark">
                PRIVATE INQUIRY
              </a>
            </div>
          </div>

          <div className="about-pillars">
            {ATELIER_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.code}
                className="about-pillar-card"
                style={{ "--stagger-idx": idx }}
              >
                <span className="about-pillar-code">{pillar.code}</span>
                <div className="about-pillar-text">
                  <h3 className="about-pillar-title">{pillar.title}</h3>
                  <p className="about-pillar-copy">{pillar.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
