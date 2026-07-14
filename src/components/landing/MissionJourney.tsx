import { useEffect, useRef, useState, type CSSProperties } from "react";
import { missionStages } from "../../data/content";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SectionHeading } from "../ui";
import "./MissionJourney.css";

export function MissionJourney() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [played, setPlayed] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setPlayed(true);
      return;
    }
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          setPlayed(true);
          observer.disconnect();
        }
      },
      { threshold: [0.4] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section
      ref={ref}
      className={`section mission${played ? " mission--played" : ""}`}
      aria-labelledby="mission-title"
    >
      <div className="section-inner">
        <SectionHeading
          eyebrow="Mission journey"
          title="From a Whisper to a SafeSpace"
          subtitle="One path from fear in the conversation to care without shame."
        />

        <ol className="mission__path" aria-label="Mission journey stages">
          {missionStages.map((stage, index) => (
            <li
              key={stage.id}
              className="mission__stage"
              style={{ "--i": index } as CSSProperties}
            >
              <span className="mission__node" aria-hidden="true">
                {index + 1}
              </span>
              <div className="mission__card">
                <h3>{stage.title}</h3>
                <p>{stage.blurb}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
