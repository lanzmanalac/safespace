export type ChikaMessage = {
  id: string;
  text: string;
  isMyth: boolean;
  claimId: string;
};

/** Deterministic 3-message presentation / ?demo=1 round (~15s). */
export const demoMessages: ChikaMessage[] = [
  {
    id: "demo-1",
    text: "HIV nakukuha sa yakap.",
    isMyth: true,
    claimId: "transmission-casual",
  },
  {
    id: "demo-2",
    text: "ART helps people with HIV live long, healthy lives.",
    isMyth: false,
    claimId: "art-manageable",
  },
  {
    id: "demo-3",
    text: "Undetectable still transmits HIV sexually.",
    isMyth: true,
    claimId: "uu-sexual",
  },
];

/** Longer deterministic deck for normal mode (~25–30s). */
export const normalMessages: ChikaMessage[] = [
  ...demoMessages,
  {
    id: "n-4",
    text: "Sharing utensils can spread HIV.",
    isMyth: true,
    claimId: "transmission-food",
  },
  {
    id: "n-5",
    text: "Consistent condom use greatly reduces HIV transmission risk.",
    isMyth: false,
    claimId: "prevention-condoms",
  },
  {
    id: "n-6",
    text: "You can tell if someone has HIV by looking at them.",
    isMyth: true,
    claimId: "appearance-not-status",
  },
];
