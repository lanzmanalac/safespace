import { posterEnabled } from "../../data/content";
import "./PosterSection.css";

type PosterSectionProps = {
  onOpenConversation: () => void;
};

export function PosterSection({ onOpenConversation }: PosterSectionProps) {
  if (!posterEnabled) return null;

  return (
    <section
      className="section poster-section"
      aria-labelledby="poster-title"
      id="poster"
    >
      <div className="section-inner poster-section__inner">
        <h2 id="poster-title">SafeSpace Beyond the Screen</h2>
        <figure className="poster-frame">
          <img
            src="/campaign-poster.png"
            alt="SafeSpace campaign poster: Know your status. Respect every story. A Philippine youth HIV awareness message inviting people to open the conversation."
          />
          <figcaption>
            Take the campaign offline—posters turn whispers into hallway
            conversations.
          </figcaption>
        </figure>
        <button
          type="button"
          className="btn btn--primary"
          onClick={onOpenConversation}
        >
          Open the Conversation
        </button>
      </div>
    </section>
  );
}
