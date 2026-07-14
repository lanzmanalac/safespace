/**
 * Guidance for finding care — not a facility database.
 * Directory URLs live only in the sources registry.
 */
export const careGuidance = {
  title: "Find care, not fear",
  subtitle:
    "Use official directories, call before you go, and confirm today’s services. SafeSpace does not list individual facility hours, costs, or contacts.",
  beforeYouGo: [
    "Call or message the facility first—hours, stocks, and services change.",
    "Ask which services are offered today (screening, confirmatory, PrEP, PEP, ART).",
    "Ask whether fees apply and whether PhilHealth accreditation is relevant for your visit.",
    "Never assume a service is free unless the facility confirms it.",
  ],
  askChecklist: [
    "Do you offer voluntary HIV counseling and testing today?",
    "If a screening test is reactive, what is the confirmatory pathway?",
    "Do you provide or refer for PrEP / PEP / ART?",
    "What documents or appointments help a first visit go smoothly?",
    "Is this site PhilHealth-accredited for the benefit I need?",
  ],
  /** Source ids (canonical registry) — labeled correctly by scope in UI */
  directorySourceIds: [
    "doh-hubs-nationwide",
    "philhealth-facilities",
    "philhealth-benefits",
    "doh-hubs-car",
  ] as const,
  steps: [
    {
      title: "Open an official directory",
      body: "Start with a DOH-designated facility list or PhilHealth’s accredited facilities directory—not crowded messaging threads.",
    },
    {
      title: "Match your region, then confirm",
      body: "Pick a plausible site near you, then call or use the facility’s published channels before traveling.",
    },
    {
      title: "Arrive with questions, leave with a plan",
      body: "If testing, ask about counseling, consent, confirmatory steps, and follow-up. If treating or preventing, ask what happens next.",
    },
  ],
};

export const testingSteps = [
  {
    id: "find-provider",
    text: "Find an accredited provider and confirm the schedule.",
    claimIds: [] as string[],
  },
  {
    id: "counsel-consent",
    text: "Receive confidential counseling and provide informed consent.",
    claimIds: ["consent-15"],
  },
  {
    id: "screening",
    text: "Take a screening test.",
    claimIds: ["test-pathway"],
  },
  {
    id: "confirmatory",
    text: "If reactive, follow the provider-led confirmatory pathway—a reactive screening or self-test is not yet a diagnosis.",
    claimIds: ["test-pathway"],
  },
  {
    id: "link-care",
    text: "If confirmed, connect directly to treatment and care.",
    claimIds: ["treat-all", "art-manageable"],
  },
  {
    id: "window",
    text: "If non-reactive after a recent exposure, ask about the window period and retesting.",
    claimIds: ["window-period"],
  },
];

export const treatmentStages = [
  {
    id: "before",
    title: "Before effective treatment",
    body: "HIV once commonly progressed without medicines that could reliably suppress the virus.",
    claimIds: ["hiv-vs-aids"],
  },
  {
    id: "art",
    title: "ART changes the path",
    body: "Antiretroviral therapy (ART) now suppresses HIV and protects the immune system when taken consistently.",
    claimIds: ["art-manageable"],
  },
  {
    id: "treat-all",
    title: "Start care promptly",
    body: "People diagnosed with HIV should start ART without delay—care begins with diagnosis, not waiting for illness.",
    claimIds: ["treat-all"],
  },
  {
    id: "uu-philhealth",
    title: "Undetectable & PhilHealth benefits",
    body: "A sustained undetectable viral load means zero risk of sexual transmission (U=U). PhilHealth publishes HIV-related benefits for accredited providers—confirm current coverage before you rely on package details. HIV remains highly manageable with consistent ART and care—not easy to cure, and not yet curable.",
    claimIds: ["uu-sexual", "philhealth-ohat"],
  },
];
