"use client";

import { useEffect, useRef } from "react";

/**
 * Holds back the CSS animations inside it until the page is on screen.
 *
 * A page opened in a background tab would otherwise play them while nobody
 * is looking. Without JavaScript they simply play when the page loads.
 */
export function PlayWhenVisible({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || document.visibilityState === "visible") return;
    if (typeof element.getAnimations !== "function") return;

    const animations = element.getAnimations({ subtree: true });
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = 0;
    }

    const play = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", play);
      for (const animation of animations) animation.play();
    };
    document.addEventListener("visibilitychange", play);
    return () => document.removeEventListener("visibilitychange", play);
  }, []);

  return <span ref={ref}>{children}</span>;
}
