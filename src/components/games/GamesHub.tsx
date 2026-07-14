import { SHOW_BIYAHE } from "../../data/content";
import { BackToHubs } from "../ui";
import { BiyaheRunner } from "./BiyaheRunner";
import { ChikaCheck } from "./ChikaCheck";
import "./GamesHub.css";

type GamesHubProps = {
  demoMode: boolean;
  active: boolean;
  resetToken: number;
  onBack: () => void;
  onGoTesting: () => void;
  onGoTreatment: () => void;
  onGoSupport: () => void;
};

export function GamesHub({
  demoMode,
  active,
  resetToken,
  onBack,
  onGoTesting,
  onGoTreatment,
  onGoSupport,
}: GamesHubProps) {
  return (
    <div className="hub-content games-hub">
      {SHOW_BIYAHE && !demoMode ? (
        <div className="games-pick">
          <article className="game-pick__card game-pick__card--primary">
            <p className="tag-pixel">Required</p>
            <h3>Chika Check</h3>
            <p>Catch the myth before it becomes stigma.</p>
          </article>
          <article className="game-pick__card">
            <p className="tag-pixel">Also available</p>
            <h3>Biyahe Kontra Stigma</h3>
            <p>Jump myth bubbles. Collect facts. Arrive at care.</p>
          </article>
        </div>
      ) : null}

      <ChikaCheck
        demoMode={demoMode}
        active={active}
        resetToken={resetToken}
        autoStart={demoMode}
        onGoTesting={onGoTesting}
        onGoTreatment={onGoTreatment}
        onGoSupport={onGoSupport}
      />

      {SHOW_BIYAHE && !demoMode ? (
        <BiyaheRunner active={active} resetToken={resetToken} />
      ) : null}

      <BackToHubs onClick={onBack} />
    </div>
  );
}
