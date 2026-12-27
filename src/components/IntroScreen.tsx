"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SPLASH_IMAGES } from "@/lib/splash";

const START_DELAY_MS = 250;
const STEP_MS = 230;
const HOLD_BEFORE_OPEN_MS = 450;
const OPEN_MS = 1000;
const HOLD_OPEN_MS = 400;
const FADE_MS = 700;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const LAST_INDEX = SPLASH_IMAGES.length - 1;

type Phase = "frame" | "open" | "leaving" | "done";

export function IntroScreen() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("frame");
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const timers = SPLASH_IMAGES.map((_, index) =>
      window.setTimeout(() => setShown(index + 1), START_DELAY_MS + STEP_MS * index),
    );
    const openAt = START_DELAY_MS + STEP_MS * SPLASH_IMAGES.length + HOLD_BEFORE_OPEN_MS;
    const leaveAt = openAt + OPEN_MS + HOLD_OPEN_MS;
    timers.push(
      window.setTimeout(() => {
        const frame = frameRef.current;
        if (frame) {
          setScale(Math.min(window.innerWidth / frame.offsetWidth, window.innerHeight / frame.offsetHeight));
        }
        setPhase("open");
      }, openAt),
      window.setTimeout(() => setPhase("leaving"), leaveAt),
      window.setTimeout(() => setPhase("done"), leaveAt + FADE_MS),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  if (phase === "done") return null;

  const lastShown = shown > LAST_INDEX;
  const nameClasses = "pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-splash transition-opacity duration-300";

  return (
    <div
      aria-hidden="true"
      className={`intro-screen fixed inset-0 z-[100] flex items-center justify-center bg-paper transition-opacity duration-700 ease-[var(--ease-out-soft)] ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        ref={frameRef}
        style={{ transform: `scale(${scale})` }}
        className="relative aspect-[3/2] w-splash-frame overflow-hidden transition-transform duration-1000 ease-[var(--ease-in-out-expo)]"
      >
        {SPLASH_IMAGES.map((src, index) => (
          <div
            key={src}
            data-shown={shown > index ? "" : undefined}
            className="splash-strip absolute inset-0 transition-[clip-path] duration-500 ease-[var(--ease-out-soft)]"
          >
            <Image src={src} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
            {index === LAST_INDEX ? null : <div className="absolute inset-0 bg-scrim-soft" />}
          </div>
        ))}
      </div>
      <p className={`${nameClasses} text-paper ${lastShown ? "opacity-0" : "opacity-100"}`}>
        <span>
          <em className="italic">by</em>.sofiasilva
        </span>
      </p>
      <p className={`${nameClasses} text-ink ${lastShown && phase === "frame" ? "opacity-100" : "opacity-0"}`}>
        <span>
          <em className="italic">by</em>.sofiasilva
        </span>
      </p>
    </div>
  );
}
