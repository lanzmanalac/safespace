import type { ChikaMessage } from "../data/chikaMessages";
import { claim } from "../data/claims";

export type ChikaPhase =
  | "tutorial"
  | "playing"
  | "feedback"
  | "results";

export type FeedbackKind = "caught-myth" | "missed-myth" | "wrong-catch" | "let-pass";

export type RoundResult = {
  messageId: string;
  correct: boolean;
  kind: FeedbackKind;
};

export function evaluateAction(
  message: ChikaMessage,
  caught: boolean,
): { correct: boolean; kind: FeedbackKind } {
  if (message.isMyth && caught) {
    return { correct: true, kind: "caught-myth" };
  }
  if (message.isMyth && !caught) {
    return { correct: false, kind: "missed-myth" };
  }
  if (!message.isMyth && caught) {
    return { correct: false, kind: "wrong-catch" };
  }
  return { correct: true, kind: "let-pass" };
}

export function feedbackCopy(
  message: ChikaMessage,
  kind: FeedbackKind,
): string {
  const fact = claim(message.claimId).statement;
  switch (kind) {
    case "caught-myth":
      return `Myth checked. ${fact}`;
    case "missed-myth":
      return `That one slipped by—gently now: ${fact}`;
    case "wrong-catch":
      return `That message was accurate. Let supportive facts pass. ${fact}`;
    case "let-pass":
      return `Good call—accurate messages can keep traveling. ${fact}`;
  }
}

/** Message travel duration in ms for presentation (~15s / 3 msgs including feedback). */
export const DEMO_TRAVEL_MS = 3200;
export const NORMAL_TRAVEL_MS = 3800;
export const FEEDBACK_MS = 1600;
export const FEEDBACK_SUCCESS_MS = 2400;

export function feedbackDuration(kind: FeedbackKind): number {
  return kind === "caught-myth" || kind === "let-pass"
    ? FEEDBACK_SUCCESS_MS
    : FEEDBACK_MS;
}
