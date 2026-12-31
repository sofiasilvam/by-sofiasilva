"use client";

import { useEffect } from "react";

const ITEM_SELECTOR = ".section-item-media";
const MIN_SCALE_PROPERTY = "--item-min-scale";
const FULL_PERCENT = 100;
const SCROLL_TIMELINE_QUERY = "animation-timeline: view()";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function SectionItemScale() {
  useEffect(() => {
    if (CSS.supports(SCROLL_TIMELINE_QUERY) || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const items = [...document.querySelectorAll<HTMLElement>(ITEM_SELECTOR)];
    let frame = 0;
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      items.forEach((item) => {
        const box = item.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (viewport - box.top) / (viewport + box.height)));
        const minScale = Number.parseFloat(getComputedStyle(item).getPropertyValue(MIN_SCALE_PROPERTY));
        const nearness = 1 - Math.abs(progress - 0.5) * 2;
        item.style.transform = `scale(${(minScale + (1 - minScale) * nearness).toFixed(3)})`;
        item.style.transformOrigin = `50% ${(progress * FULL_PERCENT).toFixed(1)}%`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
