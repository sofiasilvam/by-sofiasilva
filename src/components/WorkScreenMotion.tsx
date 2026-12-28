"use client";

import { useEffect } from "react";

const SCREEN_SELECTOR = ".work-screen";
const MAGNET_SELECTOR = "[data-magnet]";
const IN_VIEW_THRESHOLD = 0.2;
const MAGNET_RADIUS_PX = 320;
const MAGNET_PULL_PX = 18;
const EASING = 0.12;
const SETTLE_PX = 0.05;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

type Magnet = { element: HTMLElement; x: number; y: number; targetX: number; targetY: number };

export function WorkScreenMotion() {
  useEffect(() => {
    const screens = [...document.querySelectorAll<HTMLElement>(SCREEN_SELECTOR)];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) (entry.target as HTMLElement).dataset.in = "";
        }),
      { threshold: IN_VIEW_THRESHOLD },
    );
    screens.forEach((screen) => observer.observe(screen));

    const still = window.matchMedia(REDUCED_MOTION_QUERY).matches || !window.matchMedia(FINE_POINTER_QUERY).matches;
    if (still) return () => observer.disconnect();

    const magnets: Magnet[] = [...document.querySelectorAll<HTMLElement>(MAGNET_SELECTOR)].map((element) => ({
      element,
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    }));
    let frame = 0;

    const step = () => {
      frame = 0;
      let moving = false;
      magnets.forEach((magnet) => {
        magnet.x += (magnet.targetX - magnet.x) * EASING;
        magnet.y += (magnet.targetY - magnet.y) * EASING;
        if (Math.abs(magnet.targetX - magnet.x) > SETTLE_PX || Math.abs(magnet.targetY - magnet.y) > SETTLE_PX) moving = true;
        magnet.element.style.translate = `${magnet.x.toFixed(2)}px ${magnet.y.toFixed(2)}px`;
      });
      if (moving) frame = window.requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame) frame = window.requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      magnets.forEach((magnet) => {
        const box = magnet.element.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2 - magnet.x);
        const dy = event.clientY - (box.top + box.height / 2 - magnet.y);
        const distance = Math.hypot(dx, dy);
        const reach = Math.max(box.width, box.height) / 2 + MAGNET_RADIUS_PX;
        const pull = distance < reach && distance > 0 ? (1 - distance / reach) * MAGNET_PULL_PX : 0;
        magnet.targetX = distance > 0 ? (dx / distance) * pull : 0;
        magnet.targetY = distance > 0 ? (dy / distance) * pull : 0;
      });
      wake();
    };
    const onPointerLeave = () => {
      magnets.forEach((magnet) => {
        magnet.targetX = 0;
        magnet.targetY = 0;
      });
      wake();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
