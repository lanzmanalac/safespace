import { useEffect, useState } from "react";
import { missionStages, site } from "../../data/content";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { DialogueBox } from "../ui";
import { CafeScene } from "./CafeScene";
import "./Hero.css";

type HeroProps = {
  onExplore: () => void;
  onFindTesting: () => void;
};

const STAGE_MS = 2000;

export function Hero({ onExplore, onFindTesting }: HeroProps) {
  return (
    <section className="hero section section--band" aria-labelledby="hero-title">
      <div className="section-inner hero__grid">
        <div className="hero__copy">
          <p className="hero__arc section-eyebrow">{site.storyArc}</p>
          <h1 id="hero-title">{site.title}</h1>
          <p className="hero__oneliner">{site.oneLiner}</p>

          <DialogueBox label="The whisper">
            <p>
              <strong>Problem:</strong> {site.problem}
            </p>
            <p>
              <strong>Mission:</strong> {site.mission}
            </p>
            <p className="hero__campaign">{site.campaignLine}</p>
          </DialogueBox>

          <p className="hero__core" role="note">
            {site.coreMessage}
          </p>

          <div className="cta-row">
            <button type="button" className="btn btn--primary" onClick={onExplore}>
              Explore SafeSpace
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onFindTesting}
            >
              Find testing and care
            </button>
          </div>
        </div>

        <div className="hero__visual">
          <CafeScene mood="whisper" />
          <HeroMissionPath />
        </div>
      </div>
    </section>
  );
}

function HeroMissionPath() {
  const reduced = useReducedMotion();
  const last = missionStages.length - 1;
  const [active, setActive] = useState(reduced ? last : 0);
  const [finished, setFinished] = useState(reduced);
  const [autoPlay, setAutoPlay] = useState(!reduced);

  useEffect(() => {
    if (reduced) {
      setActive(last);
      setFinished(true);
      setAutoPlay(false);
      return;
    }
    if (!autoPlay) return;

    let step = 0;
    let timer = 0;
    let cancelled = false;
    setActive(0);
    setFinished(false);

    const later = (fn: () => void, ms: number) => {
      timer = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
    };

    const advance = () => {
      if (step >= last) {
        setFinished(true);
        setAutoPlay(false);
        return;
      }
      step += 1;
      setActive(step);
      later(advance, STAGE_MS);
    };

    later(advance, STAGE_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduced, last, autoPlay]);

  const goTo = (index: number) => {
    setAutoPlay(false);
    setActive(index);
    setFinished(index >= last);
  };

  const progress = last === 0 ? 100 : (active / last) * 100;
  const spotlightTitle =
    active === last ? "The SafeSpace Project" : missionStages[active].title;
  const spotlightBlurb = missionStages[active].blurb;

  return (
    <aside
      className={`hero-journey${finished ? " hero-journey--peak" : ""}`}
      aria-label="Mission journey: From a whisper to a conversation"
    >
      <p className="hero-journey__eyebrow section-eyebrow">
        From a whisper to a conversation
      </p>

      {/* Static spotlight — no decorative aria-live cycling */}
      <div className="hero-journey__stage-spotlight surface-inset">
        <p className="hero-journey__stage-title">{spotlightTitle}</p>
        <p className="hero-journey__stage-blurb">{spotlightBlurb}</p>
      </div>

      <div className="hero-journey__controls">
        <button
          type="button"
          className="btn btn--ghost"
          disabled={active <= 0}
          onClick={() => goTo(Math.max(0, active - 1))}
        >
          Back
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          disabled={active >= last}
          onClick={() => goTo(Math.min(last, active + 1))}
        >
          {active >= last ? "Complete" : "Next"}
        </button>
      </div>

      <div className="hero-journey__track">
        <div className="hero-journey__rail" aria-hidden="true">
          <span
            className="hero-journey__rail-fill"
            style={{ height: `${progress}%` }}
          />
        </div>

        <ol className="hero-journey__path">
          {missionStages.map((stage, index) => {
            const state =
              index < active ? "past" : index === active ? "current" : "next";
            const label =
              index === last ? "The SafeSpace Project" : stage.title;

            return (
              <li
                key={stage.id}
                className={`hero-journey__node hero-journey__node--${state}`}
              >
                <button
                  type="button"
                  className="hero-journey__node-btn"
                  onClick={() => goTo(index)}
                >
                  <span className="hero-journey__dot" aria-hidden="true" />
                  <span className="hero-journey__label">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}
