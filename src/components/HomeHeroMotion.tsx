"use client";

import { useEffect } from "react";

const HERO_SELECTOR = ".home-hero";
const PROGRESS_PROPERTY = "--hero-progress";
const GROW_SELECTOR = ".hero-name-grow";
const GROW_WIDTH_PROPERTY = "--grow-width";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const easeInOut = (value: number) => (value < 0.5 ? 2 * value * value : 1 - (-2 * value + 2) ** 2 / 2);

export function HomeHeroMotion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(HERO_SELECTOR);
    if (!hero || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    let frame = 0;
    const measure = () => {
      hero.querySelectorAll<HTMLElement>(GROW_SELECTOR).forEach((part) => {
        part.style.setProperty(GROW_WIDTH_PROPERTY, `${part.scrollWidth}px`);
      });
    };
    const update = () => {
      frame = 0;
      const box = hero.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, -box.top / travel)) : 0;
      hero.style.setProperty(PROGRESS_PROPERTY, easeInOut(progress).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    document.fonts.ready.then(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
