import { useEffect, useState } from "react";

export type ScrollState = {
  progress: number;
  scrolled: boolean;
};

/**
 * Tracks document scroll position once, throttled by requestAnimationFrame.
 */
export function useScrollProgress(): ScrollState {
  const [state, setState] = useState<ScrollState>({ progress: 0, scrolled: false });

  useEffect(() => {
    let frame = 0;
    let lastProgress = -1;
    let lastScrolled = false;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const scrolled = window.scrollY > 12;

      if (Math.abs(progress - lastProgress) > 0.001) {
        lastProgress = progress;
        setState((prev) => ({ ...prev, progress }));
      }
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        setState((prev) => ({ ...prev, scrolled }));
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
