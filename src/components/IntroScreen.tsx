"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SPLASH_IMAGES } from "@/lib/splash";

const START_DELAY_MS = 250;
const STEP_MS = 230;
const HOLD_BEFORE_OPEN_MS = 350;
const OPEN_MS = 1000;
const HOLD_OPEN_MS = 250;
const FADE_MS = 700;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type Phase = "frame" | "open" | "leaving" | "done";

export function IntroScreen() {
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("frame");

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const timers = SPLASH_IMAGES.map((_, index) =>
      window.setTimeout(() => setShown(index + 1), START_DELAY_MS + STEP_MS * index),
    );
    const openAt = START_DELAY_MS + STEP_MS * SPLASH_IMAGES.length + HOLD_BEFORE_OPEN_MS;
    const leaveAt = openAt + OPEN_MS + HOLD_OPEN_MS;
    timers.push(
      window.setTimeout(() => setPhase("open"), openAt),
      window.setTimeout(() => setPhase("leaving"), leaveAt),
      window.setTimeout(() => setPhase("done"), leaveAt + FADE_MS),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`intro-screen fixed inset-0 z-[100] bg-paper transition-opacity duration-700 ease-[var(--ease-out-soft)] ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        data-open={phase === "frame" ? undefined : ""}
        className="splash-clip absolute inset-0 transition-[clip-path] duration-1000 ease-[var(--ease-in-out-expo)]"
      >
        {SPLASH_IMAGES.map((src, index) => (
          <div
            key={src}
            data-shown={shown > index ? "" : undefined}
            className="splash-strip absolute inset-0 transition-[clip-path] duration-500 ease-[var(--ease-out-soft)]"
          >
            <Image src={src} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-scrim-soft" />
      </div>
      <p className="absolute inset-0 flex items-center justify-center font-serif text-splash text-paper">
        <span>
          <em className="italic">by</em>.sofiasilva
        </span>
      </p>
    </div>
  );
}
