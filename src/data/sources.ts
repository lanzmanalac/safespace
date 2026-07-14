export type SourceScope = "nationwide" | "regional" | "global" | "legal";

export type Source = {
  id: string;
  publisher: string;
  title: string;
  href?: string;
  /** Publication or known access date for audit display */
  accessedOrPublished: string;
  scope: SourceScope;
  note?: string;
  /** Roles for footer Evidence Library filtering */
  roles: Array<"evidence" | "directory" | "legal">;
};

/**
 * Canonical source registry — every URL and publisher label on the site
 * must resolve through cite(). One URL owns one id.
 */
export const sources: Source[] = [
  {
    id: "doh-q4-2025",
    publisher: "DOH Epidemiology Bureau / SHIP",
    title: "2025 Q4 HIV/AIDS Surveillance Report of the Philippines",
    href: "https://www.ship.ph/wp-content/uploads/2026/02/2025_Q4-HIV-AIDS-Surveillance-Report-of-the-Philippines-2.pdf",
    accessedOrPublished: "Q4 2025 (published via SHIP, Feb 2026)",
    scope: "nationwide",
    note: "4,277 newly reported cases in Q4 2025; 1,361 (32%) ages 15–24; 1,929 (45%) ages 25–34.",
    roles: ["evidence"],
  },
  {
    id: "who-hiv",
    publisher: "World Health Organization",
    title: "HIV and AIDS — Questions and answers",
    href: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids",
    accessedOrPublished: "WHO Q&A page dated 30 July 2024; accessed July 2026",
    scope: "global",
    note: "Supports transmission routes, condom prevention, ART/undetectable sexual non-transmission, testing confirmation pathway, and that HIV is not curable.",
    roles: ["evidence"],
  },
  {
    id: "who-pep",
    publisher: "World Health Organization",
    title: "Guidelines for HIV post-exposure prophylaxis",
    href: "https://www.who.int/publications/i/item/9789240095137",
    accessedOrPublished: "WHO publication ISBN 978-92-4-009513-7",
    scope: "global",
    note: "PEP is most effective when started as soon as possible, ideally within 24 hours and no later than 72 hours after exposure.",
    roles: ["evidence"],
  },
  {
    id: "philhealth-benefits",
    publisher: "PhilHealth",
    title: "PhilHealth benefits",
    href: "https://www.philhealth.gov.ph/benefits/",
    accessedOrPublished: "Accessed July 2026",
    scope: "nationwide",
    note: "Confirm current OHAT and related HIV benefit package details on PhilHealth channels before relying on them.",
    roles: ["evidence", "directory"],
  },
  {
    id: "philhealth-facilities",
    publisher: "PhilHealth",
    title: "PhilHealth accredited health care facilities",
    href: "https://www.philhealth.gov.ph/partners/providers/facilities/accredited/",
    accessedOrPublished: "Accessed July 2026",
    scope: "nationwide",
    roles: ["directory"],
  },
  {
    id: "ra-11166",
    publisher: "Republic of the Philippines",
    title: "Republic Act No. 11166 — Philippine HIV and AIDS Policy Act",
    href: "https://lawphil.net/statutes/repacts/ra2018/ra_11166_2018.html",
    accessedOrPublished: "RA 11166 (2018)",
    scope: "legal",
    roles: ["evidence", "legal"],
  },
  {
    id: "doh-hubs-nationwide",
    publisher: "Department of Health",
    title:
      "Directory of DOH-designated HIV treatment hubs and primary HIV care facilities (as of Dec 31, 2024)",
    href: "https://pia.gov.ph/wp-content/uploads/2025/03/DOH-Designated-HIV-Treatment-Hubs-and-Primary-HIV-Care-Facilities-in-the-Philippines-As-of-Dec-31-2024.pdf",
    accessedOrPublished: "As of Dec 31, 2024 (PIA-hosted DOH circular annex)",
    scope: "nationwide",
    note: "Facility lists change. Prefer the latest DOH circular when available, and always call before visiting.",
    roles: ["directory"],
  },
  {
    id: "doh-hubs-car",
    publisher: "DOH Cordillera Administrative Region (CAR)",
    title: "HIV treatment hubs — Cordillera Administrative Region",
    href: "https://caro.doh.gov.ph/hiv-treatment-hubs/",
    accessedOrPublished: "Accessed July 2026",
    scope: "regional",
    note: "Regional CAR listing only — not a nationwide directory.",
    roles: ["directory"],
  },
];

export function cite(id: string): Source {
  const found = sources.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown source: ${id}`);
  }
  return found;
}

export function citeMany(ids: string[]): Source[] {
  const seen = new Set<string>();
  const out: Source[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(cite(id));
  }
  return out;
}

export function sourcesByRole(
  role: Source["roles"][number],
): Source[] {
  return sources.filter((s) => s.roles.includes(role));
}
