"use client";

import { useEffect, useState } from "react";

/**
 * True while the visitor is scrolling down past `offset`, so chrome can slide
 * away and give the content the screen. Scrolling up brings it back at once.
 */
export function useHideOnScroll(offset = 240, tolerance = 8): boolean {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const delta = y - last;
      if (Math.abs(delta) > tolerance) {
        setHidden(delta > 0 && y > offset);
        last = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset, tolerance]);
  return hidden;
}
