"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/Wordmark";
import { GREETING_ID } from "@/lib/site";
import { SPLASH_ENABLED, SPLASH_IMAGES } from "@/lib/splash";

const START_DELAY_MS = 250;
const STEP_MS = 230;
const HOLD_BEFORE_OPEN_MS = 350;
const OPEN_MS = 1000;
const HOLD_OPEN_MS = 250;
const FADE_MS = 700;
const HOME_PATH = "/";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type Phase = "frame" | "open" | "leaving" | "done";

export function IntroScreen() {
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("frame");
  const router = useRouter();

  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === "reload" && !document.getElementById(GREETING_ID)) {
      router.replace(HOME_PATH);
    }
    window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
    }
    window.scrollTo(0, 0);
    const resetScroll = () => window.scrollTo(0, 0);
    if (document.readyState !== "complete") window.addEventListener("load", resetScroll, { once: true });
    const cleanUp = () => window.removeEventListener("load", resetScroll);
    const markDone = () => {
      document.documentElement.dataset.introDone = "";
    };
    if (!SPLASH_ENABLED || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      markDone();
      return cleanUp;
    }
    const timers = SPLASH_IMAGES.map((_, index) =>
      window.setTimeout(() => setShown(index + 1), START_DELAY_MS + STEP_MS * index),
    );
    const openAt = START_DELAY_MS + STEP_MS * SPLASH_IMAGES.length + HOLD_BEFORE_OPEN_MS;
    const leaveAt = openAt + OPEN_MS + HOLD_OPEN_MS;
    timers.push(
      window.setTimeout(() => setPhase("open"), openAt),
      window.setTimeout(() => {
        markDone();
        setPhase("leaving");
      }, leaveAt),
      window.setTimeout(() => setPhase("done"), leaveAt + FADE_MS),
    );
    return () => {
      cleanUp();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [router]);

  if (!SPLASH_ENABLED || phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`intro-screen fixed inset-0 z-[100] backdrop-blur-glass transition-[opacity,background-color] duration-700 ease-[var(--ease-out-soft)] ${
        phase === "frame" ? "bg-paper" : "bg-glass"
      } ${phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <div
        data-open={phase === "frame" ? undefined : ""}
        className="splash-clip absolute inset-0 transition-[clip-path] duration-1000 ease-[var(--ease-in-out-expo)]"
      >
        <div className={`absolute inset-0 transition-opacity duration-700 ${phase === "frame" ? "opacity-100" : "opacity-0"}`}>
          {SPLASH_IMAGES.map((image, index) => (
            <div
              key={image.src}
              className="absolute top-1/2 left-1/2 h-splash-frame-tall w-splash-frame -translate-x-1/2 -translate-y-1/2"
            >
              <div
                data-shown={shown > index ? "" : undefined}
                className="splash-strip absolute inset-0 transition-[clip-path] duration-500 ease-[var(--ease-out-soft)]"
              >
                <Image src={image.src} alt="" fill loading="eager" sizes="(min-width: 640px) 16rem, 11rem" className={`object-cover ${image.position ?? ""}`} />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-scrim-soft" />
      </div>
      <p className="absolute inset-0 flex items-center justify-center font-serif text-splash text-paper">
        <Wordmark />
      </p>
    </div>
  );
}
