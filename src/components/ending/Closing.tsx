import { site } from "../../data/content";
import { DialogueBox, EvidenceLibrary, SiteFooterNotes } from "../ui";
import { CafeScene } from "../landing/CafeScene";
import "./Closing.css";

type ClosingProps = {
  onFindTesting: () => void;
  onReplayChika: () => void;
};

export function Closing({ onFindTesting, onReplayChika }: ClosingProps) {
  return (
    <>
      <section
        className="section closing section--end"
        id="ending"
        aria-labelledby="ending-title"
      >
        <div className="section-inner closing__grid">
          <div>
            <p className="section-eyebrow closing__setting">
              Same café · {site.storyArc}
            </p>
            <h2 id="ending-title">
              A safe space begins when the whisper becomes a conversation.
            </h2>
            <DialogueBox label="Closing">
              <p className="closing__line">
                Check the facts. Choose care. Open the conversation.
              </p>
            </DialogueBox>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={onFindTesting}
              >
                Find testing and care
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={onReplayChika}
              >
                Replay Chika Check
              </button>
            </div>
            <p className="closing__sources-link">
              <a href="#sources">View evidence library</a>
            </p>
          </div>
          <CafeScene mood="conversation" className="closing__scene" />
        </div>
      </section>

      <EvidenceLibrary />
      <SiteFooterNotes />
    </>
  );
}
