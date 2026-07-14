import { useState } from "react";
import { treatmentStages } from "../../data/careGuidance";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  SectionHeading,
  SectionSourceTray,
  WhereThisComesFrom,
} from "../ui";

export function TreatmentTimeline() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(reduced ? treatmentStages.length - 1 : 0);
  const stage = treatmentStages[active];
  const progress =
    treatmentStages.length <= 1
      ? 100
      : (active / (treatmentStages.length - 1)) * 100;

  return (
    <div className="testing-block" id="treatment-today">
      <SectionHeading
        eyebrow="Treatment"
        title="Treatment: Then and Now"
        subtitle="Four stages of how care progressed—not a claim that HIV is cured."
      />

      <div className="alive-path" aria-label="Treatment progress timeline">
        <div className="alive-path__spotlight surface-raised">
          <p className="alive-path__kicker section-eyebrow">
            Stage {active + 1} of {treatmentStages.length}
          </p>
          <p className="alive-path__title">{stage.title}</p>
          <p className="alive-path__body">{stage.body}</p>
          <WhereThisComesFrom claimIds={stage.claimIds} />
        </div>

        <div className="alive-path__controls">
          <button
            type="button"
            className="btn btn--ghost"
            disabled={active <= 0}
            onClick={() => setActive((n) => Math.max(0, n - 1))}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            disabled={active >= treatmentStages.length - 1}
            onClick={() =>
              setActive((n) => Math.min(treatmentStages.length - 1, n + 1))
            }
          >
            Next stage
          </button>
        </div>

        <div className="alive-path__track">
          <div className="alive-path__rail" aria-hidden="true">
            <span
              className="alive-path__rail-fill"
              style={{ height: `${progress}%` }}
            />
          </div>
          <ol className="alive-path__list">
            {treatmentStages.map((s, index) => {
              const state =
                index < active ? "past" : index === active ? "current" : "next";
              return (
                <li
                  key={s.id}
                  className={`alive-path__node alive-path__node--${state}`}
                >
                  <button
                    type="button"
                    className="alive-path__node-btn"
                    aria-current={index === active ? "step" : undefined}
                    onClick={() => setActive(index)}
                  >
                    <span className="alive-path__dot" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="alive-path__label">{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <SectionSourceTray
        claimIds={treatmentStages.flatMap((s) => s.claimIds)}
      />
    </div>
  );
}
