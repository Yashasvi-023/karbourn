import { Fragment, useEffect, useMemo, useRef, useState } from "react";

const MISSION_LINES = [
  "OUR MISSION GOES BEYOND HARDWARE.",
  "WE CREATE UNIQUE MASTERPIECES",
  "THAT DEFY CONVENTION",
];

export default function OurMission() {
  const sectionRef = useRef(null);
  const [litCount, setLitCount] = useState(0);

  const { parsedLines, totalChars } = useMemo(() => {
    let charIndex = 0;
    const lines = MISSION_LINES.map((lineText) =>
      lineText.split(" ").map((word) => ({
        word,
        chars: Array.from(word).map((ch) => ({
          ch,
          index: charIndex++,
        })),
      }))
    );
    return { parsedLines: lines, totalChars: charIndex };
  }, []);

  useEffect(() => {
    let rafId = null;

    const updateLighting = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startPoint = vh * 0.82;
      const endPoint = vh * 0.24;
      const rawProgress = (startPoint - rect.top) / (startPoint - endPoint);
      const progress = Math.max(0, Math.min(1, rawProgress));
      setLitCount(Math.round(progress * totalChars));
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateLighting);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateLighting();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [totalChars]);

  return (
    <section className="mission-section" id="our-mission" ref={sectionRef}>
      <svg className="mission-lines" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <path d="M-80 620 Q 120 350 20 80" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <path d="M-40 620 Q 170 360 75 80" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <path d="M0 620 Q 220 370 130 80" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <path d="M40 620 Q 270 380 185 80" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <path d="M80 620 Q 320 390 240 80" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <path d="M120 620 Q 370 400 295 80" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <path d="M160 620 Q 420 410 350 80" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      </svg>

      <div className="container mission-inner">
        <h2 className="mission-statement">
          {parsedLines.map((words, lineIdx) => (
            <Fragment key={lineIdx}>
              {words.map((wordObj, wordIdx) => (
                <Fragment key={`${lineIdx}-${wordIdx}`}>
                  <span className="mission-word">
                    {wordObj.chars.map((charObj) => (
                      <span
                        key={charObj.index}
                        className={`mission-char${charObj.index < litCount ? " is-lit" : ""}`}
                      >
                        {charObj.ch}
                      </span>
                    ))}
                  </span>
                  {wordIdx < words.length - 1 ? " " : null}
                </Fragment>
              ))}
              {lineIdx < parsedLines.length - 1 ? <br /> : null}
            </Fragment>
          ))}
        </h2>

        <div className="btn-group btn-group-center">
          <a href="#about-us" className="btn btn-outline-dark">
            ABOUT US
          </a>
          <a href="#find-model" className="btn btn-slate">
            ALL MODELS
          </a>
        </div>
      </div>
    </section>
  );
}
