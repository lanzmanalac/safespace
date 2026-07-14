/**
 * Legacy one-shot path reveal — prefer user-controlled steppers in UI.
 * Kept for optional section-entry experiments; not used by default paths.
 */
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function usePathReveal(itemCount: number, stageMs = 900) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(reduced ? Math.max(itemCount - 1, 0) : -1);
  const [started, setStarted] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setActive(Math.max(itemCount - 1, 0));
      setStarted(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: [0.2] },
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [reduced, itemCount]);

  useEffect(() => {
    if (!started || reduced || itemCount <= 0) return;

    let step = 0;
    setActive(0);

    const id = window.setInterval(() => {
      step += 1;
      if (step >= itemCount) {
        window.clearInterval(id);
        return;
      }
      setActive(step);
    }, stageMs);

    return () => window.clearInterval(id);
  }, [started, reduced, itemCount, stageMs]);

  const done = active >= itemCount - 1 && active >= 0;
  const progress =
    itemCount <= 1
      ? done
        ? 100
        : 0
      : active < 0
        ? 0
        : (active / (itemCount - 1)) * 100;

  return { ref, active, done, progress, started };
}
