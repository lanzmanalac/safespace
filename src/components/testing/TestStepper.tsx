import { useState } from "react";
import { testingSteps } from "../../data/careGuidance";
import { claim } from "../../data/claims";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  SectionHeading,
  SectionSourceTray,
  WhereThisComesFrom,
} from "../ui";

export function TestStepper() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(reduced ? testingSteps.length - 1 : 0);
  const step = testingSteps[active];
  const progress =
    testingSteps.length <= 1
      ? 100
      : (active / (testingSteps.length - 1)) * 100;

  return (
    <div className="testing-block">
      <SectionHeading
        eyebrow="Testing"
        title="What happens during an HIV test?"
        subtitle="A calm, confidential path—step by step."
      />

      <aside className="surface-urgent pep-card" role="note">
        <p className="pep-card__tag section-eyebrow">Urgent</p>
        <p>
          <strong>Possible exposure within 72 hours?</strong>{" "}
          {claim("pep-urgency").statement}
        </p>
        <WhereThisComesFrom claimId="pep-urgency" />
      </aside>

      <div className="alive-path alive-path--test" aria-label="HIV test steps">
        <div className="alive-path__spotlight surface-raised">
          <p className="alive-path__kicker section-eyebrow">
            Step {active + 1} of {testingSteps.length}
          </p>
          <p className="alive-path__body alive-path__body--lg">{step.text}</p>
          {step.claimIds.length ? (
            <WhereThisComesFrom claimIds={step.claimIds} />
          ) : null}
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
            disabled={active >= testingSteps.length - 1}
            onClick={() =>
              setActive((n) => Math.min(testingSteps.length - 1, n + 1))
            }
          >
            Next step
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
            {testingSteps.map((s, index) => {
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
                    <span className="alive-path__label">{s.text}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <SectionSourceTray
        claimIds={[
          "pep-urgency",
          ...testingSteps.flatMap((s) => s.claimIds),
        ]}
      />
    </div>
  );
}
