import { useCallback, useEffect, useRef, useState } from "react";
import {
  demoMessages,
  normalMessages,
  type ChikaMessage,
} from "../../data/chikaMessages";
import { claim } from "../../data/claims";
import { cite } from "../../data/sources";
import {
  DEMO_TRAVEL_MS,
  feedbackDuration,
  NORMAL_TRAVEL_MS,
  evaluateAction,
  feedbackCopy,
  type ChikaPhase,
  type FeedbackKind,
  type RoundResult,
} from "../../games/chikaLogic";
import { PublisherChip, WhereThisComesFrom } from "../ui";
import "./ChikaCheck.css";

type ChikaCheckProps = {
  demoMode: boolean;
  active: boolean;
  resetToken: number;
  onGoTesting: () => void;
  onGoTreatment: () => void;
  onGoSupport: () => void;
  autoStart?: boolean;
};

export function ChikaCheck({
  demoMode,
  active,
  resetToken,
  onGoTesting,
  onGoTreatment,
  onGoSupport,
  autoStart = false,
}: ChikaCheckProps) {
  const deck = demoMode ? demoMessages : normalMessages;
  const travelMs = demoMode ? DEMO_TRAVEL_MS : NORMAL_TRAVEL_MS;

  const [phase, setPhase] = useState<ChikaPhase>("tutorial");
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<{
    kind: FeedbackKind;
    text: string;
    claimId: string;
  } | null>(null);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [animKey, setAnimKey] = useState(0);
  const resolvedRef = useRef(false);
  const message: ChikaMessage | undefined = deck[index];

  const resetAll = useCallback(() => {
    setPhase("tutorial");
    setIndex(0);
    setFeedback(null);
    setResults([]);
    setAnimKey(0);
    resolvedRef.current = false;
  }, []);

  useEffect(() => {
    resetAll();
  }, [resetToken, resetAll]);

  useEffect(() => {
    if (!active) {
      resetAll();
    }
  }, [active, resetAll]);

  useEffect(() => {
    if (active && autoStart && phase === "tutorial") {
      setPhase("playing");
      setAnimKey((k) => k + 1);
    }
  }, [active, autoStart, phase]);

  const resolve = useCallback(
    (caught: boolean) => {
      if (phase !== "playing" || !message || resolvedRef.current) return;
      resolvedRef.current = true;
      const { correct, kind } = evaluateAction(message, caught);
      setFeedback({
        kind,
        text: feedbackCopy(message, kind),
        claimId: message.claimId,
      });
      setResults((prev) => [
        ...prev,
        { messageId: message.id, correct, kind },
      ]);
      setPhase("feedback");
    },
    [phase, message],
  );

  useEffect(() => {
    if (phase !== "playing" || !active) return;
    resolvedRef.current = false;
    const t = window.setTimeout(() => resolve(false), travelMs);
    return () => window.clearTimeout(t);
  }, [phase, index, animKey, travelMs, resolve, active]);

  useEffect(() => {
    if (phase !== "feedback" || !feedback) return;
    const t = window.setTimeout(() => {
      const next = index + 1;
      if (next >= deck.length) {
        setPhase("results");
        setFeedback(null);
      } else {
        setIndex(next);
        setFeedback(null);
        setPhase("playing");
        setAnimKey((k) => k + 1);
        resolvedRef.current = false;
      }
    }, feedbackDuration(feedback.kind));
    return () => window.clearTimeout(t);
  }, [phase, index, deck.length, feedback]);

  useEffect(() => {
    if (!active || phase !== "playing") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        resolve(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, phase, resolve]);

  const mythsChecked = results.filter(
    (r) => r.kind === "caught-myth",
  ).length;

  const feedbackTitle =
    feedback?.kind === "caught-myth"
      ? "Myth caught!"
      : feedback?.kind === "let-pass"
        ? "Truth passed!"
        : feedback?.kind === "missed-myth"
          ? "Myth slipped by"
          : feedback?.kind === "wrong-catch"
            ? "Hold — that was a fact"
            : null;

  const feedbackMark =
    feedback?.kind === "caught-myth"
      ? "✓"
      : feedback?.kind === "let-pass"
        ? "→"
        : feedback?.kind === "missed-myth"
          ? "!"
          : feedback?.kind === "wrong-catch"
            ? "×"
            : "";

  return (
    <div className="chika">
      <header className="chika__header">
        <p className="tag-pixel chika__badge">Game · Chika Check</p>
        <h3>Catch the myth before it becomes stigma.</h3>
      </header>

      {phase === "tutorial" ? (
        <div className="chika__panel">
          <p className="chika__lede">
            Chat bubbles slide toward <strong>Forward</strong>. Catch myths. Let
            facts pass.
          </p>
          <ol className="chika__how">
            <li>
              <span className="chika__how-n" aria-hidden="true">
                1
              </span>
              <span>
                <strong>Watch</strong> the message slide toward Forward.
              </span>
            </li>
            <li>
              <span className="chika__how-n" aria-hidden="true">
                2
              </span>
              <span>
                <strong>Myth?</strong> Tap it or press Space to catch it.
              </span>
            </li>
            <li>
              <span className="chika__how-n" aria-hidden="true">
                3
              </span>
              <span>
                <strong>Fact or support?</strong> Let it pass—don’t tap.
              </span>
            </li>
            <li>
              <span className="chika__how-n" aria-hidden="true">
                4
              </span>
              <span>
                <strong>Score:</strong> Myths Checked (not lives or diagnoses).
              </span>
            </li>
          </ol>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setPhase("playing");
              setAnimKey((k) => k + 1);
            }}
          >
            Start {demoMode ? "presentation round" : "round"}
          </button>
        </div>
      ) : null}

      {phase === "playing" || phase === "feedback" ? (
        <div
          className={`chika__stage${
            feedback
              ? ` chika__stage--${feedback.kind}`
              : ""
          }`}
        >
          <div className="chika__hud">
            <span className="tag-pixel">
              Message {Math.min(index + 1, deck.length)} / {deck.length}
            </span>
            <span>Myths Checked: {mythsChecked}</span>
          </div>
          <div className="chika__track">
            {phase === "playing" && message ? (
              <button
                type="button"
                key={animKey}
                className="chika__bubble"
                style={{ animationDuration: `${travelMs}ms` }}
                onClick={() => resolve(true)}
                aria-label={`Chat message: ${message.text}. Tap to catch if myth.`}
              >
                {message.text}
              </button>
            ) : null}
            {phase === "feedback" && feedback ? (
              <div
                className={`chika__burst chika__burst--${feedback.kind}`}
                aria-hidden="true"
              >
                <span className="chika__burst-mark">{feedbackMark}</span>
              </div>
            ) : null}
            <div className="chika__forward" aria-hidden="true">
              Forward →
            </div>
          </div>
          {feedback ? (
            <div
              className={`chika__feedback chika__feedback--${feedback.kind}`}
              role="status"
            >
              <p className="chika__feedback-banner">
                <span className="chika__feedback-mark" aria-hidden="true">
                  {feedbackMark}
                </span>
                <span className="chika__feedback-title">{feedbackTitle}</span>
              </p>
              <p className="chika__feedback-body">{feedback.text}</p>
              <p className="chika__source">
                <PublisherChip
                  source={cite(claim(feedback.claimId).sourceIds[0])}
                  compact
                />
              </p>
              <WhereThisComesFrom claimId={feedback.claimId} />
            </div>
          ) : (
            <p className="chika__hint">
              Tap the message or press <kbd>Space</kbd> to catch a myth.
            </p>
          )}
        </div>
      ) : null}

      {phase === "results" ? (
        <div className="chika__panel chika__results">
          <p className="tag-pixel">Round complete</p>
          <h4>Myths Checked: {mythsChecked}</h4>
          <p>
            You practiced catching fear before it spreads—and letting facts keep
            traveling.
          </p>
          <div className="cta-row">
            <button type="button" className="btn btn--primary" onClick={onGoTesting}>
              Testing & Care
            </button>
            <button type="button" className="btn btn--olive" onClick={onGoTreatment}>
              Treatment Today
            </button>
            <button type="button" className="btn btn--secondary" onClick={onGoSupport}>
              Support a Friend
            </button>
          </div>
          <div className="cta-row">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setIndex(0);
                setResults([]);
                setFeedback(null);
                setPhase("playing");
                setAnimKey((k) => k + 1);
              }}
            >
              Replay
            </button>
            <button type="button" className="btn btn--ghost" onClick={resetAll}>
              Reset
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
