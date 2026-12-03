import { useReveal } from "../utils/useReveal";

export default function GetInTouch() {
  const [blockRef, isRevealed] = useReveal(0.18);

  return (
    <section className="touch-section" id="get-in-touch">
      <div className="container">
        <div ref={blockRef} className={`touch-block reveal-block${isRevealed ? " is-revealed" : ""}`}>
          <h2 className="section-heading section-heading-xl">GET IN TOUCH</h2>
          <p className="touch-copy">
            We are here to cater to your expectations and tailor our services to fit your
            requirements. If you have any questions or special requests, we are available to assist
            you.
          </p>
          <div className="btn-group">
            <a href="#contact-us" className="btn btn-outline-dark">
              FIND A DEALER
            </a>
            <a href="#contact-us" className="btn btn-slate">
              CONTACT US
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
