import { useCallback, useEffect, useState } from "react";
import type { HubId } from "../data/content";

const HUB_IDS: HubId[] = ["testing", "games", "stigma"];

function hashToHub(hash: string): HubId | null {
  const id = hash.replace(/^#/, "") as HubId;
  return HUB_IDS.includes(id) ? id : null;
}

export function useHashHub() {
  const [activeHub, setActiveHubState] = useState<HubId | null>(() =>
    typeof window !== "undefined" ? hashToHub(window.location.hash) : null,
  );

  useEffect(() => {
    const sync = () => setActiveHubState(hashToHub(window.location.hash));
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const setActiveHub = useCallback((hub: HubId | null) => {
    setActiveHubState(hub);
    if (hub) {
      const next = `#${hub}`;
      if (window.location.hash !== next) {
        window.history.pushState(null, "", next);
      }
    } else if (window.location.hash) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
  }, []);

  const toggleHub = useCallback(
    (hub: HubId) => {
      setActiveHub(activeHub === hub ? null : hub);
    },
    [activeHub, setActiveHub],
  );

  return { activeHub, setActiveHub, toggleHub };
}
