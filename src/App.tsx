import { useCallback, useEffect, useRef, useState } from "react";
import { Hero } from "./components/landing/Hero";
import { HubSelector } from "./components/hubs/HubSelector";
import { TestingHub } from "./components/testing/TestingHub";
import { GamesHub } from "./components/games/GamesHub";
import { StigmaHub } from "./components/stigma/StigmaHub";
import { PosterSection } from "./components/campaign/PosterSection";
import { Closing } from "./components/ending/Closing";
import { useDemoMode } from "./hooks/useDemoMode";
import { useHashHub } from "./hooks/useHashHub";
import type { HubId } from "./data/content";

function scrollToEl(el: HTMLElement | null) {
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const demoMode = useDemoMode();
  const { activeHub, setActiveHub } = useHashHub();
  const [gameResetToken, setGameResetToken] = useState(0);
  const [prevHub, setPrevHub] = useState<HubId | null>(null);
  const triggerRefs = useRef<Partial<Record<HubId, HTMLButtonElement | null>>>(
    {},
  );
  const lastOpenedRef = useRef<HubId | null>(null);

  useEffect(() => {
    if (prevHub === "games" && activeHub !== "games") {
      setGameResetToken((t) => t + 1);
    }
    setPrevHub(activeHub);
  }, [activeHub, prevHub]);

  useEffect(() => {
    if (activeHub) {
      lastOpenedRef.current = activeHub;
      requestAnimationFrame(() => {
        const panel = document.getElementById(`hub-panel-${activeHub}`);
        scrollToEl(panel ?? document.getElementById("hubs"));
      });
    }
  }, [activeHub]);

  const closeHub = useCallback(() => {
    const was = lastOpenedRef.current ?? activeHub;
    setActiveHub(null);
    requestAnimationFrame(() => {
      const trigger = was ? triggerRefs.current[was] : null;
      if (trigger) {
        trigger.focus();
        scrollToEl(trigger);
      } else {
        scrollToEl(document.getElementById("hubs"));
      }
    });
  }, [activeHub, setActiveHub]);

  const handleToggle = useCallback(
    (hub: HubId) => {
      if (activeHub === hub) {
        closeHub();
      } else {
        setActiveHub(hub);
      }
    },
    [activeHub, closeHub, setActiveHub],
  );

  const openHub = useCallback(
    (hub: HubId) => {
      setActiveHub(hub);
    },
    [setActiveHub],
  );

  const resetDemo = useCallback(() => {
    setActiveHub(null);
    setGameResetToken((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [setActiveHub]);

  let panel = null;
  if (activeHub === "testing") {
    panel = <TestingHub onBack={closeHub} />;
  } else if (activeHub === "games") {
    panel = (
      <GamesHub
        demoMode={demoMode}
        active={activeHub === "games"}
        resetToken={gameResetToken}
        onBack={closeHub}
        onGoTesting={() => openHub("testing")}
        onGoTreatment={() => {
          openHub("testing");
          requestAnimationFrame(() => {
            scrollToEl(document.getElementById("treatment-today"));
          });
        }}
        onGoSupport={() => {
          openHub("stigma");
          requestAnimationFrame(() => {
            scrollToEl(document.getElementById("support-friend"));
          });
        }}
      />
    );
  } else if (activeHub === "stigma") {
    panel = <StigmaHub onBack={closeHub} />;
  }

  return (
    <>
      <a className="skip-link" href="#hubs">
        Skip to hubs
      </a>

      <Hero
        onExplore={() => scrollToEl(document.getElementById("hubs"))}
        onFindTesting={() => openHub("testing")}
      />

      <HubSelector
        activeHub={activeHub}
        onToggle={handleToggle}
        panel={panel}
        triggerRefs={triggerRefs}
      />

      <PosterSection onOpenConversation={() => scrollToEl(document.getElementById("ending"))} />

      <Closing
        onFindTesting={() => openHub("testing")}
        onReplayChika={() => {
          setGameResetToken((t) => t + 1);
          openHub("games");
        }}
      />

      {demoMode ? (
        <button type="button" className="demo-reset" onClick={resetDemo}>
          Reset demo
        </button>
      ) : null}
    </>
  );
}
