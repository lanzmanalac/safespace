import { useMemo, useState } from "react";
import {
  centers,
  costLabels,
  type CostStatus,
  type ServiceFilter,
} from "../../data/centers";
import { careDirectories } from "../../data/content";
import { cite } from "../../data/sources";
import { SectionHeading, Surface } from "../ui";
import "./testing.css";

function matchesService(
  c: (typeof centers)[number],
  service: ServiceFilter,
): boolean {
  if (service === "any") return true;
  return Boolean(c[service]);
}

export function CareLocator() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [place, setPlace] = useState("all");
  const [service, setService] = useState<ServiceFilter>("any");
  const [freeOnly, setFreeOnly] = useState(false);

  const regions = useMemo(
    () => [...new Set(centers.map((c) => c.region))].sort(),
    [],
  );

  const places = useMemo(() => {
    const pool =
      region === "all" ? centers : centers.filter((c) => c.region === region);
    return [...new Set(pool.map((c) => `${c.city}, ${c.province}`))].sort();
  }, [region]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return centers.filter((c) => {
      if (region !== "all" && c.region !== region) return false;
      if (place !== "all" && `${c.city}, ${c.province}` !== place) return false;
      if (!matchesService(c, service)) return false;
      if (freeOnly && c.costStatus !== "verified_free") return false;
      if (!q) return true;
      const hay =
        `${c.name} ${c.city} ${c.province} ${c.region} ${c.address}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, region, place, service, freeOnly]);

  return (
    <div className="testing-block care-locator">
      <SectionHeading
        eyebrow="Find care"
        title="Find care, not fear"
        subtitle="Search sample pathways across the Philippines, then confirm with official directories."
      />

      <aside className="surface-urgent locator-notice" role="note">
        <p className="care-guidance__urgent-label">Before you go</p>
        <p>
          <strong>Call the facility first.</strong> Hours, stock, and costs
          change. Never assume a service is free unless they confirm it.
        </p>
      </aside>

      <p className="locator-fallbacks">
        <span className="locator-fallbacks__label">Confirm with:</span>{" "}
        {careDirectories.map((dir, i) => {
          const source = cite(dir.id);
          return (
            <span key={dir.id}>
              {i > 0 ? <span aria-hidden="true"> · </span> : null}
              <a href={source.href} target="_blank" rel="noopener noreferrer">
                {dir.label}
              </a>
              <span className="locator-fallbacks__scope"> ({dir.scopeNote})</span>
            </span>
          );
        })}
      </p>

      <div className="locator-filters">
        <label>
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Facility, city, or region"
          />
        </label>
        <label>
          Region
          <select
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setPlace("all");
            }}
          >
            <option value="all">All regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        <label>
          Province or city
          <select value={place} onChange={(e) => setPlace(e.target.value)}>
            <option value="all">All places</option>
            {places.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label>
          Service type
          <select
            value={service}
            onChange={(e) => setService(e.target.value as ServiceFilter)}
          >
            <option value="any">Any</option>
            <option value="screening">Screening</option>
            <option value="confirmatory">Confirmatory</option>
            <option value="prep">PrEP</option>
            <option value="pep">PEP</option>
            <option value="art">ART</option>
          </select>
        </label>
        <label className="locator-check">
          <input
            type="checkbox"
            checked={freeOnly}
            onChange={(e) => setFreeOnly(e.target.checked)}
          />
          <span className="locator-check__text">
            Often-free screening
            <span className="locator-check__hint">
              Confirm when you call
            </span>
          </span>
        </label>
      </div>

      <p className="locator-count" aria-live="polite">
        {filtered.length} center{filtered.length === 1 ? "" : "s"} shown
      </p>

      <ul className="locator-list">
        {filtered.map((c) => (
          <li key={c.id}>
            <Surface as="article" variant="raised" className="center-card">
              <h3>{c.name}</h3>
              <p className="center-card__place">
                {c.region} · {c.province} · {c.city}
              </p>
              <p>{c.address}</p>
              <ul className="center-card__services">
                <ServiceTag on={c.screening} label="Screening" />
                <ServiceTag on={c.confirmatory} label="Confirmatory" />
                <ServiceTag on={c.prep} label="PrEP" />
                <ServiceTag on={c.pep} label="PEP" />
                <ServiceTag on={c.art} label="ART" />
              </ul>
              <p className="center-card__cost">
                {costLabels[c.costStatus as CostStatus]} — {c.costNote}
              </p>
              <details className="center-card__details">
                <summary>Hours, contact, and source</summary>
                <dl className="center-card__meta-list">
                  <div>
                    <dt>Hours</dt>
                    <dd>{c.hours}</dd>
                  </div>
                  <div>
                    <dt>Appointments</dt>
                    <dd>{c.appointmentPolicy}</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>{c.contact}</dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>
                      {c.officialSource} · Listed {c.lastVerified} — confirm
                      before you go
                    </dd>
                  </div>
                </dl>
              </details>
            </Surface>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="locator-empty">
          No local sample matches. Try the official directories above, then call
          before you visit.
        </p>
      ) : null}
    </div>
  );
}

function ServiceTag({ on, label }: { on: boolean; label: string }) {
  return (
    <li className={on ? "svc svc--on" : "svc svc--off"}>
      <span aria-hidden="true">{on ? "✓" : "–"}</span> {label}
      <span className="sr-only">{on ? " available" : " not listed"}</span>
    </li>
  );
}
