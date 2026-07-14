import type { ReactNode, RefObject } from "react";
import { hubs, type HubId } from "../../data/content";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { SectionHeading } from "../ui";
import "./HubSelector.css";

type HubSelectorProps = {
  activeHub: HubId | null;
  onToggle: (hub: HubId) => void;
  panel: ReactNode;
  triggerRefs: RefObject<Partial<Record<HubId, HTMLButtonElement | null>>>;
};

export function HubSelector({
  activeHub,
  onToggle,
  panel,
  triggerRefs,
}: HubSelectorProps) {
  const isDesktop = useMediaQuery("(min-width: 800px)");

  return (
    <section
      className="section hubs section--band-deep"
      id="hubs"
      aria-labelledby="hubs-title"
    >
      <div className="section-inner">
        <SectionHeading
          eyebrow="Choose a path"
          title="Choose where to begin."
          subtitle="Open one hub at a time. Each path leads back here."
        />

        {isDesktop ? (
          <DesktopChooser
            activeHub={activeHub}
            onToggle={onToggle}
            panel={panel}
            triggerRefs={triggerRefs}
          />
        ) : (
          <MobileAccordion
            activeHub={activeHub}
            onToggle={onToggle}
            panel={panel}
            triggerRefs={triggerRefs}
          />
        )}
      </div>
    </section>
  );
}

function MobileAccordion({
  activeHub,
  onToggle,
  panel,
  triggerRefs,
}: HubSelectorProps) {
  return (
    <div className="hubs__accordion" role="list">
      {hubs.map((hub) => {
        const expanded = activeHub === hub.id;
        const panelId = `hub-panel-${hub.id}`;
        return (
          <div key={hub.id} className="hubs__accordion-item" role="listitem">
            <button
              type="button"
              id={`hub-tab-${hub.id}`}
              ref={(el) => {
                if (triggerRefs.current) {
                  triggerRefs.current[hub.id] = el;
                }
              }}
              className={`hub-card surface-interactive${
                expanded ? " surface-interactive--selected hub-card--active" : ""
              }`}
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => onToggle(hub.id)}
            >
              <HubCardInner hub={hub} expanded={expanded} />
            </button>
            {expanded ? (
              <div
                className="hubs__panel hubs__panel--inline hub-panel-enter"
                id={panelId}
                role="region"
                aria-labelledby={`hub-tab-${hub.id}`}
              >
                {panel}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function DesktopChooser({
  activeHub,
  onToggle,
  panel,
  triggerRefs,
}: HubSelectorProps) {
  return (
    <div className="hubs__desktop">
      <div className="hubs__cards" role="tablist" aria-label="SafeSpace hubs">
        {hubs.map((hub) => {
          const expanded = activeHub === hub.id;
          return (
            <button
              key={hub.id}
              type="button"
              role="tab"
              id={`hub-tab-${hub.id}`}
              ref={(el) => {
                if (triggerRefs.current) {
                  triggerRefs.current[hub.id] = el;
                }
              }}
              className={`hub-card surface-interactive${
                expanded
                  ? " surface-interactive--selected hub-card--active"
                  : ""
              }`}
              aria-expanded={expanded}
              aria-controls={
                activeHub ? `hub-panel-${activeHub}` : undefined
              }
              aria-selected={expanded}
              onClick={() => onToggle(hub.id)}
            >
              <HubCardInner hub={hub} expanded={expanded} />
            </button>
          );
        })}
      </div>

      {activeHub ? (
        <div
          className="hubs__panel hub-panel-enter"
          id={`hub-panel-${activeHub}`}
          role="tabpanel"
          aria-labelledby={`hub-tab-${activeHub}`}
        >
          {panel}
        </div>
      ) : null}
    </div>
  );
}

function HubCardInner({
  hub,
  expanded,
}: {
  hub: (typeof hubs)[number];
  expanded: boolean;
}) {
  return (
    <>
      <span className="hub-card__icon" aria-hidden="true">
        {hub.icon}
      </span>
      <span className="hub-card__label">{hub.label}</span>
      <span className="hub-card__blurb">{hub.blurb}</span>
      <span className="hub-card__state section-eyebrow">
        {expanded ? "Open" : "Open path"}
      </span>
    </>
  );
}
