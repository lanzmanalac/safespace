import type { HTMLAttributes, ReactNode } from "react";
import { cite, citeMany, sourcesByRole, type Source } from "../../data/sources";
import { claim, type Claim } from "../../data/claims";
import {
  campaignCredit,
  disclaimer,
  privacyNote,
  safetyReminder,
  LAST_REVIEWED,
} from "../../data/content";
import "./ui.css";

export function DialogueBox({
  children,
  label,
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <div className="dialogue-box surface-raised">
      {label ? <p className="dialogue-box__label tag-pixel">{label}</p> : null}
      <div className="dialogue-box__body">{children}</div>
    </div>
  );
}

type SurfaceProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "li" | "aside";
  variant?:
    | "plain"
    | "raised"
    | "interactive"
    | "inset"
    | "urgent"
    | "evidence";
} & Omit<HTMLAttributes<HTMLElement>, "as">;

export function Surface({
  children,
  className = "",
  as: Tag = "div",
  variant = "raised",
  ...rest
}: SurfaceProps) {
  return (
    <Tag
      className={`surface-${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** @deprecated Prefer Surface — kept for gradual migration aliases */
export function OutlinedCard(props: SurfaceProps) {
  return <Surface variant="raised" {...props} />;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  decorativeEyebrow = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Pixelify only for campaign/game labels */
  decorativeEyebrow?: boolean;
}) {
  return (
    <header className="section-heading">
      {eyebrow ? (
        <p
          className={
            decorativeEyebrow ? "tag-pixel section-heading__eyebrow" : "section-eyebrow"
          }
        >
          {eyebrow}
        </p>
      ) : null}
      <h2>{title}</h2>
      {subtitle ? <p className="section-heading__sub">{subtitle}</p> : null}
    </header>
  );
}

export function PublisherChip({
  source,
  compact = false,
}: {
  source: Source;
  compact?: boolean;
}) {
  return (
    <span className={`publisher-chip${compact ? " publisher-chip--compact" : ""}`}>
      <span className="publisher-chip__pub">{source.publisher}</span>
      {!compact ? (
        <span className="publisher-chip__scope"> · {scopeLabel(source)}</span>
      ) : null}
    </span>
  );
}

function scopeLabel(source: Source): string {
  switch (source.scope) {
    case "nationwide":
      return "Nationwide";
    case "regional":
      return "Regional";
    case "global":
      return "Global";
    case "legal":
      return "Legal";
    default:
      return source.scope;
  }
}

export function WhereThisComesFrom({
  claimId,
  claimIds,
}: {
  claimId?: string;
  claimIds?: string[];
}) {
  const ids = claimIds?.length
    ? claimIds
    : claimId
      ? [claimId]
      : [];
  if (!ids.length) return null;

  const claimRecords = ids.map((id) => claim(id));
  const sourceIds = claimRecords.flatMap((c) => c.sourceIds);
  const sourceList = citeMany(sourceIds);
  const reviewed = claimRecords[0]?.lastReviewed;

  return (
    <details className="where-from surface-evidence">
      <summary className="where-from__summary">Where this comes from</summary>
      <div className="where-from__body disclosure-body">
        {claimRecords.map((c) => (
          <p key={c.id} className="where-from__claim">
            {c.statement}
          </p>
        ))}
        <ul className="where-from__sources">
          {sourceList.map((s) => (
            <li key={s.id}>
              <PublisherChip source={s} compact />
              {": "}
              {s.href ? (
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>
              ) : (
                s.title
              )}
            </li>
          ))}
        </ul>
        {reviewed ? (
          <p className="where-from__reviewed">Content reviewed {reviewed}</p>
        ) : null}
      </div>
    </details>
  );
}

export function SectionSourceTray({
  sourceIds,
  claimIds,
}: {
  sourceIds?: string[];
  claimIds?: string[];
}) {
  const fromClaims = (claimIds ?? []).flatMap((id) => claim(id).sourceIds);
  const merged = citeMany([...(sourceIds ?? []), ...fromClaims]);
  if (!merged.length) return null;

  return (
    <aside className="source-tray surface-evidence" aria-label="Sources for this section">
      <p className="source-tray__label">Sources</p>
      <ul className="source-tray__list">
        {merged.map((s) => (
          <li key={s.id}>
            <PublisherChip source={s} compact />
            {": "}
            {s.href ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.title}
              </a>
            ) : (
              s.title
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Inline publisher cue without nested links (safe near buttons). */
export function ClaimCiteInline({ claimId }: { claimId: string }) {
  const c = claim(claimId);
  const primary = cite(c.sourceIds[0]);
  return <PublisherChip source={primary} compact />;
}

export function EvidenceLibrary() {
  const evidence = sourcesByRole("evidence");
  const directories = sourcesByRole("directory");
  const legal = sourcesByRole("legal");

  return (
    <section
      className="evidence-library section"
      id="sources"
      aria-labelledby="evidence-title"
    >
      <div className="section-inner stack--lg">
        <header className="evidence-library__header">
          <p className="evidence-library__eyebrow">Sources</p>
          <h2 id="evidence-title" className="evidence-library__title">
            Evidence library
          </h2>
          <p className="evidence-library__intro">
            Primary sources for medical, legal, statistical, and directory
            claims on this site. One URL has one owner below.
          </p>
        </header>

        <SourceGroup
          title="Health & statistics"
          mark="◈"
          list={evidence}
        />
        <SourceGroup title="Directories" mark="◎" list={directories} />
        <SourceGroup title="Legal" mark="§" list={legal} />

        <p className="evidence-library__reviewed">
          <strong>Content last reviewed:</strong> {LAST_REVIEWED}
        </p>
      </div>
    </section>
  );
}

function SourceGroup({
  title,
  mark,
  list,
}: {
  title: string;
  mark: string;
  list: Source[];
}) {
  const unique = new Map<string, Source>();
  for (const s of list) unique.set(s.id, s);
  const items = [...unique.values()];
  if (!items.length) return null;

  return (
    <div className="evidence-group">
      <h3 className="evidence-group__title">
        <span className="evidence-group__mark" aria-hidden="true">
          {mark}
        </span>
        {title}
      </h3>
      <ul className="evidence-group__grid">
        {items.map((s) => (
          <li key={s.id} className="evidence-card">
            <div className="evidence-card__top">
              <span className={`evidence-card__scope evidence-card__scope--${s.scope}`}>
                {scopeLabel(s)}
              </span>
              <span className="evidence-card__publisher">{s.publisher}</span>
            </div>
            <p className="evidence-card__title">
              {s.href ? (
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.title}
                  <span className="evidence-card__ext" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                s.title
              )}
            </p>
            <p className="evidence-card__date">{s.accessedOrPublished}</p>
            {s.note ? (
              <details className="evidence-card__note">
                <summary>What this supports</summary>
                <p>{s.note}</p>
              </details>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooterNotes() {
  return (
    <footer className="site-footer-notes section" aria-label="Privacy, disclaimer, and credits">
      <div className="section-inner stack">
        <div>
          <h2 className="site-footer-notes__title">Privacy</h2>
          <p>{privacyNote}</p>
        </div>
        <div>
          <h2 className="site-footer-notes__title">Safety reminder</h2>
          <p>{safetyReminder}</p>
        </div>
        <div>
          <h2 className="site-footer-notes__title">Disclaimer</h2>
          <p>{disclaimer}</p>
        </div>
        <p className="site-footer-notes__credit">{campaignCredit}</p>
      </div>
    </footer>
  );
}

export function BackToHubs({ onClick }: { onClick: () => void }) {
  return (
    <div className="back-to-hubs">
      <button type="button" className="btn btn--ghost" onClick={onClick}>
        Back to the three paths
      </button>
    </div>
  );
}

export function PillTab({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={`pill-tab${active ? " pill-tab--active" : ""}`}
      onClick={onClick}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}

export type { Claim, Source };
