export const SHOW_BIYAHE = false;
export const posterEnabled = false;

export { LAST_CONTENT_REVIEW as LAST_REVIEWED } from "./claims";

export const site = {
  title: "The SafeSpace Project",
  oneLiner:
    "A Philippine youth campaign turning HIV misinformation into facts, care, and stigma-free action.",
  problem:
    "HIV is manageable. Stigma still keeps people from learning, testing, and seeking care.",
  mission: "Make facts easier to share than fear.",
  campaignLine: "Know your status. Respect every story.",
  coreMessage:
    "SafeSpace fights misinformation—not HIV or people living with HIV.",
  storyArc: "From a whisper to a conversation.",
};

export const missionStages = [
  {
    id: "whisper",
    title: "Hear the Whisper",
    blurb: "Recognize when fear and stigma enter the conversation.",
  },
  {
    id: "facts",
    title: "Check the Facts",
    blurb: "Replace myths with sourced information.",
  },
  {
    id: "care",
    title: "Choose Care",
    blurb: "Connect people to confidential testing and modern treatment.",
  },
  {
    id: "conversation",
    title: "Open the Conversation",
    blurb: "Make dignity and support the norm.",
  },
  {
    id: "safespace",
    title: "SafeSpace",
    blurb: "A community where people can learn and seek care without shame.",
  },
] as const;

export const hubs = [
  {
    id: "testing" as const,
    label: "Testing & Care",
    blurb: "Find care pathways, understand treatment, and know what to expect.",
    icon: "✚",
  },
  {
    id: "games" as const,
    label: "Games",
    blurb: "Learn through quick, stigma-safe play.",
    icon: "▶",
  },
  {
    id: "stigma" as const,
    label: "Learn How to Stop Stigma",
    blurb: "Check myths, respect stories, and choose C.A.R.E.",
    icon: "♥",
  },
];

export type HubId = (typeof hubs)[number]["id"];

/** Care-finding directories only — evidence/legal live in the Evidence Library. */
export const careDirectories = [
  {
    id: "doh-hubs-nationwide" as const,
    label: "DOH treatment hubs",
    scopeNote: "nationwide",
  },
  {
    id: "philhealth-facilities" as const,
    label: "PhilHealth facilities",
    scopeNote: "nationwide",
  },
  {
    id: "doh-hubs-car" as const,
    label: "DOH CAR hubs",
    scopeNote: "regional",
  },
] as const;

export const disclaimer =
  "This website shares general public-health information for education. It is not a diagnosis, not medical advice, and not a substitute for care from an accredited provider. Only an HIV test can determine someone’s status. Always call a facility before visiting to confirm services, schedules, and costs.";

export const privacyNote =
  "SafeSpace does not collect HIV status, sexual history, exact location, accounts, or game answers. Everything runs in your browser.";

export const safetyReminder =
  "Call before visiting any testing or treatment site. Only an HIV test can determine someone’s status.";

export const campaignCredit =
  "The SafeSpace Project — a Philippine youth HIV-awareness campaign.";
