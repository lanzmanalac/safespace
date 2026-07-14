import { useState } from "react";
import { careCards, mythAnswer, mythCards, storyCards } from "../../data/myths";
import { claim } from "../../data/claims";
import {
  BackToHubs,
  ClaimCiteInline,
  SectionHeading,
  SectionSourceTray,
  Surface,
  WhereThisComesFrom,
} from "../ui";
import "./StigmaHub.css";

export function StigmaHub({ onBack }: { onBack: () => void }) {
  const mythClaimIds = mythCards.map((c) => c.claimId);

  return (
    <div className="hub-content stigma-hub">
      <MythSection />
      <RespectSection />
      <CareSection />
      <div className="stigma-hub__stats surface-evidence">
        <h3>Why youth conversations matter</h3>
        <p>{claim("q4-2025-youth").statement}</p>
        <WhereThisComesFrom claimId="q4-2025-youth" />
      </div>
      <SectionSourceTray
        claimIds={[...mythClaimIds, "consent-15", "q4-2025-youth"]}
      />
      <BackToHubs onClick={onBack} />
    </div>
  );
}

function MythSection() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div>
      <SectionHeading
        eyebrow="Myths & facts"
        title="Myths, transmission, and prevention"
        subtitle="Tap a card to reveal a sourced answer. This is not a diagnostic quiz."
      />
      <ul className="myth-grid">
        {mythCards.map((card) => {
          const expanded = open === card.id;
          const answer = mythAnswer(card.claimId);
          const panelId = `myth-panel-${card.id}`;
          return (
            <li key={card.id} className="myth-item">
              <div
                className={`myth-card surface-interactive${
                  expanded ? " surface-interactive--selected" : ""
                }`}
              >
                <button
                  type="button"
                  className="myth-card__toggle"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? null : card.id)}
                >
                  <span className="myth-card__prompt">{card.prompt}</span>
                  <span className="section-eyebrow myth-card__hint">
                    {expanded ? "Hide answer" : "Tap to reveal"}
                  </span>
                  <ClaimCiteInline claimId={card.claimId} />
                </button>
                {expanded ? (
                  <div
                    id={panelId}
                    className="myth-card__answer disclosure-body surface-inset"
                  >
                    <p>{answer}</p>
                    <WhereThisComesFrom claimId={card.claimId} />
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function RespectSection() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div id="support-friend">
      <SectionHeading
        eyebrow="Respect"
        title="Respect Every Story"
        subtitle="Fictional composites—stigma wears different faces. These are not universal experiences."
      />
      <ul className="story-grid">
        {storyCards.map((story) => {
          const expanded = open === story.id;
          const panelId = `story-panel-${story.id}`;
          return (
            <li key={story.id}>
              <Surface as="article" variant="raised" className="story-card">
                <button
                  type="button"
                  className="story-card__toggle"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? null : story.id)}
                >
                  <span>
                    <strong>{story.title}</strong>
                    <em>“{story.quote}”</em>
                  </span>
                  <span className="section-eyebrow">
                    {expanded ? "Hide" : "Open response"}
                  </span>
                </button>
                {expanded ? (
                  <div
                    id={panelId}
                    className="story-card__body disclosure-body surface-inset"
                  >
                    <p>
                      <strong>Stigma:</strong> {story.stigma}
                    </p>
                    <p>
                      <strong>Respectful response:</strong> {story.respectful}
                    </p>
                    <p>
                      <strong>What not to say:</strong> {story.avoid}
                    </p>
                    <p>
                      <strong>Supportive action:</strong> {story.action}
                    </p>
                  </div>
                ) : null}
              </Surface>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CareSection() {
  return (
    <div>
      <SectionHeading
        eyebrow="C.A.R.E."
        title="Choose C.A.R.E."
        subtitle="Four concise actions you can take today."
      />
      <ul className="care-grid">
        {careCards.map((card) => (
          <li key={card.letter}>
            <Surface as="article" variant="raised" className="care-card">
              <p className="care-card__letter" aria-hidden="true">
                {card.letter}
              </p>
              <h3>{card.title}</h3>
              <p>
                {card.bodyLead}
                {card.claimId ? ` ${claim(card.claimId).statement}` : ""}
              </p>
              {card.claimId ? (
                <WhereThisComesFrom claimId={card.claimId} />
              ) : null}
            </Surface>
          </li>
        ))}
      </ul>
    </div>
  );
}
