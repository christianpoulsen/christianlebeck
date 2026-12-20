"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps handwriting that writes itself (see HandwrittenLebeck) and looks
 * after two things the CSS animation cannot do on its own.
 *
 * - It holds the writing back until the page is on screen. A page opened in
 *   a background tab would otherwise write the name while nobody is looking.
 * - Once the writing is done it takes the masks off the letters, so the
 *   finished name no longer depends on them.
 *
 * Without JavaScript the name is simply written when the page loads.
 */
export function WriteWhenVisible({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof element.getAnimations !== "function") return;

    const animations = element.getAnimations({ subtree: true });
    let stopWaiting = () => {};

    if (document.visibilityState !== "visible") {
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = 0;
      }
      const play = () => {
        if (document.visibilityState !== "visible") return;
        stopWaiting();
        for (const animation of animations) animation.play();
      };
      stopWaiting = () =>
        document.removeEventListener("visibilitychange", play);
      document.addEventListener("visibilitychange", play);
    }

    let left = false;
    Promise.all(animations.map((animation) => animation.finished)).then(
      () => {
        if (left) return;
        for (const letter of element.querySelectorAll("[mask]")) {
          letter.removeAttribute("mask");
        }
      },
      // An animation was cancelled: the name is then shown as it is.
      () => {},
    );

    return () => {
      left = true;
      stopWaiting();
    };
  }, []);

  return <span ref={ref}>{children}</span>;
}
