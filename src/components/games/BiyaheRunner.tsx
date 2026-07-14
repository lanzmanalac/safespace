import { useEffect, useRef, useState } from "react";
import "./BiyaheRunner.css";

type BiyaheProps = {
  active: boolean;
  resetToken: number;
};

/**
 * Minimal one-button runner. Hidden unless SHOW_BIYAHE is true.
 * Obstacles are myth bubbles only—never people or HIV itself.
 */
export function BiyaheRunner({ active, resetToken }: BiyaheProps) {
  const [running, setRunning] = useState(false);
  const [ended, setEnded] = useState(false);
  const [facts, setFacts] = useState(0);
  const [paused, setPaused] = useState<string | null>(null);
  const [y, setY] = useState(0);
  const jumpRef = useRef(false);
  const frameRef = useRef(0);
  const tRef = useRef(0);
  const factsRef = useRef(0);

  const reset = () => {
    setRunning(false);
    setEnded(false);
    setFacts(0);
    factsRef.current = 0;
    setPaused(null);
    setY(0);
    jumpRef.current = false;
    tRef.current = 0;
    cancelAnimationFrame(frameRef.current);
  };

  useEffect(() => {
    reset();
  }, [resetToken]);

  useEffect(() => {
    if (!active) reset();
  }, [active]);

  useEffect(() => {
    if (!running || paused || ended) return;

    let last = performance.now();
    const myths = [
      { at: 1.8, text: "HIV from sharing food?" },
      { at: 3.6, text: "Looks healthy = no HIV?" },
      { at: 5.4, text: "Testing is weakness?" },
    ];
    const factTimes = [1.2, 2.8, 4.5, 6.2];
    const hitMyths = new Set<number>();
    const hitFacts = new Set<number>();
    let jumpT = -1;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      tRef.current += dt;

      if (jumpRef.current && jumpT < 0) {
        jumpT = 0;
        jumpRef.current = false;
      }
      if (jumpT >= 0) {
        jumpT += dt;
        const h = Math.sin(Math.min(jumpT, 0.55) / 0.55 * Math.PI) * 64;
        setY(h);
        if (jumpT > 0.55) {
          jumpT = -1;
          setY(0);
        }
      }

      const t = tRef.current;
      myths.forEach((m, i) => {
        if (hitMyths.has(i)) return;
        if (Math.abs(t - m.at) < 0.12) {
          const airborne = jumpT >= 0 && jumpT < 0.55;
          if (!airborne) {
            hitMyths.add(i);
            setPaused(
              `Myth bubble cleared with a fact: ${m.text} — No. Check sourced info, then keep going.`,
            );
          } else {
            hitMyths.add(i);
          }
        }
      });

      factTimes.forEach((ft, i) => {
        if (hitFacts.has(i)) return;
        if (Math.abs(t - ft) < 0.15) {
          hitFacts.add(i);
          factsRef.current += 1;
          setFacts(factsRef.current);
        }
      });

      if (t > 7.5) {
        setEnded(true);
        setRunning(false);
        return;
      }

      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameRef.current);
  }, [running, paused, ended]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        if (paused) {
          setPaused(null);
          return;
        }
        if (!running && !ended) {
          setRunning(true);
          return;
        }
        jumpRef.current = true;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, running, ended, paused]);

  return (
    <div className="biyahe">
      <header>
        <p className="tag-pixel">Biyahe Kontra Stigma</p>
        <h3>One-button run through myth bubbles</h3>
        <p>
          Tap or Space to jump. Collect fact tokens. Myth speech bubbles are the
          only obstacles—never people, never HIV.
        </p>
      </header>

      <div className="biyahe__stage" aria-label="Biyahe game stage">
        <div className="biyahe__ground" />
        <div
          className="biyahe__runner"
          style={{ transform: `translateY(${-y}px)` }}
          aria-hidden="true"
        >
          ✦
        </div>
        {running ? <div className="biyahe__scroll" aria-hidden="true" /> : null}
      </div>

      <p className="biyahe__score">Facts collected: {facts}</p>

      {paused ? (
        <div className="biyahe__pause" role="status">
          <p>{paused}</p>
          <button type="button" className="btn btn--primary" onClick={() => setPaused(null)}>
            Continue
          </button>
        </div>
      ) : null}

      {ended ? (
        <div className="biyahe__end">
          <p>You reached the community care center.</p>
          <p>
            <strong>Facts collected: {facts}</strong>
          </p>
          <button type="button" className="btn btn--secondary" onClick={reset}>
            Reset
          </button>
        </div>
      ) : null}

      {!running && !ended ? (
        <button
          type="button"
          className="btn btn--olive"
          onClick={() => setRunning(true)}
        >
          Start Biyahe
        </button>
      ) : null}

      {running && !paused ? (
        <button
          type="button"
          className="btn btn--primary biyahe__jump"
          onClick={() => {
            jumpRef.current = true;
          }}
        >
          Jump
        </button>
      ) : null}
    </div>
  );
}
