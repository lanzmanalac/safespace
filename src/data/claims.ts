/**
 * Canonical claim records — myths, games, testing, treatment, stats, and
 * legal guidance share statement + provenance from here.
 */
export type Claim = {
  id: string;
  statement: string;
  sourceIds: string[];
  lastReviewed: string;
  topics: string[];
};

export const LAST_CONTENT_REVIEW = "July 2026";

export const claims: Claim[] = [
  {
    id: "transmission-casual",
    statement:
      "HIV is not transmitted through hugs, handshakes, sharing toilets, or casual everyday contact.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["transmission", "myths", "games"],
  },
  {
    id: "transmission-food",
    statement:
      "Sharing meals, drinks, or utensils does not transmit HIV.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["transmission", "myths", "games"],
  },
  {
    id: "prevention-condoms",
    statement:
      "Consistent, correct condom use greatly reduces the risk of HIV transmission during sex.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["prevention", "myths", "games"],
  },
  {
    id: "prep-pep",
    statement:
      "PrEP (pre-exposure prophylaxis) is medicine taken to prevent HIV before exposure. PEP (post-exposure prophylaxis) is urgent medicine after a possible exposure—ideally as soon as possible and no later than 72 hours. Ask an accredited provider.",
    sourceIds: ["who-pep", "who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["prevention", "myths", "testing"],
  },
  {
    id: "art-uu",
    statement:
      "ART (antiretroviral therapy) can suppress HIV and protect the immune system. U=U means that a sustained undetectable viral load means zero risk of sexual transmission. HIV is highly manageable with consistent ART and care—but it is not yet curable, and treatment does not make someone instantly undetectable.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["treatment", "myths", "games"],
  },
  {
    id: "appearance-not-status",
    statement:
      "A person may have HIV without visible symptoms. Looking “healthy” does not rule HIV in or out. Only an HIV test can determine status.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["testing", "myths", "games"],
  },
  {
    id: "hiv-vs-aids",
    statement:
      "HIV is the virus. AIDS is an advanced clinical stage that can develop if HIV is untreated. With timely ART and care, progression to AIDS can be prevented for many people.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["basics", "myths"],
  },
  {
    id: "art-manageable",
    statement:
      "Antiretroviral therapy (ART) can suppress HIV and protect the immune system. With consistent care, HIV is highly manageable—though not yet curable.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["treatment", "games"],
  },
  {
    id: "uu-sexual",
    statement:
      "When viral load stays undetectable with treatment, there is zero risk of sexual transmission (U=U). That does not mean HIV is cured.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["treatment", "games"],
  },
  {
    id: "treat-all",
    statement:
      "People diagnosed with HIV should start antiretroviral therapy without delay. Care begins with diagnosis—not waiting for advanced illness—so immune function and prevention benefits can start as soon as possible.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["treatment"],
  },
  {
    id: "philhealth-ohat",
    statement:
      "PhilHealth publishes HIV-related benefit information (including OHAT) for accredited providers. Confirm current coverage, eligibility, and facility accreditation before relying on package details.",
    sourceIds: ["philhealth-benefits"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["treatment", "directory"],
  },
  {
    id: "pep-urgency",
    statement:
      "After a possible HIV exposure, seek PEP urgently—ideally as soon as possible and no later than 72 hours—from an accredited provider.",
    sourceIds: ["who-pep"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["prevention", "testing"],
  },
  {
    id: "test-pathway",
    statement:
      "HIV testing typically includes counseling and informed consent, a screening test, and—if reactive—a provider-led confirmatory pathway. A reactive screening or self-test is not yet a diagnosis.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["testing"],
  },
  {
    id: "window-period",
    statement:
      "If a test is non-reactive after a recent exposure, ask a provider about the window period and whether retesting is needed.",
    sourceIds: ["who-hiv"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["testing"],
  },
  {
    id: "consent-15",
    statement:
      "Under RA 11166, a person aged 15 or older may consent to voluntary HIV testing and counseling without parental or guardian consent. Rules for persons below 15 are more conditional.",
    sourceIds: ["ra-11166"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["legal", "testing", "care"],
  },
  {
    id: "q4-2025-youth",
    statement:
      "In Q4 2025, the Philippines recorded 4,277 newly reported HIV cases. Of these, 1,361 (32%) were ages 15–24 and 1,929 (45%) were ages 25–34—together, 77% were ages 15–34.",
    sourceIds: ["doh-q4-2025"],
    lastReviewed: LAST_CONTENT_REVIEW,
    topics: ["statistics"],
  },
];

export function claim(id: string): Claim {
  const found = claims.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown claim: ${id}`);
  }
  return found;
}

export function claimsByTopic(topic: string): Claim[] {
  return claims.filter((c) => c.topics.includes(topic));
}
