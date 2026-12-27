"use client";

import { useEffect, useState } from "react";

const SEEN_KEY = "intro-seen";
const FIRST_PAUSE_MS = 700;
const LETTER_MS = 95;
const FINAL_PAUSE_MS = 650;
const FADE_MS = 700;
const FIRST_FILL = ["o", "f", "i", "a"];
const SECOND_FILL = ["i", "l", "v", "a"];
const TOTAL_LETTERS = FIRST_FILL.length + SECOND_FILL.length;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function readSeen() {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    markSeen();
  } catch {}
}

type Phase = "typing" | "leaving" | "done";

export function IntroScreen() {
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    const seen = readSeen();
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (seen || reduced) {
      markSeen();
      return;
    }
    const timers = Array.from({ length: TOTAL_LETTERS }, (_, index) =>
      window.setTimeout(() => setTyped(index + 1), FIRST_PAUSE_MS + LETTER_MS * (index + 1)),
    );
    const leaveAt = FIRST_PAUSE_MS + LETTER_MS * TOTAL_LETTERS + FINAL_PAUSE_MS;
    timers.push(
      window.setTimeout(() => {
        markSeen();
        setPhase("leaving");
      }, leaveAt),
      window.setTimeout(() => setPhase("done"), leaveAt + FADE_MS),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  if (phase === "done") return null;

  const letters = (fill: string[], offset: number) =>
    fill.map((letter, index) => (
      <span key={`${offset}-${index}`} hidden={typed <= offset + index}>
        {letter}
      </span>
    ));

  return (
    <div
      aria-hidden="true"
      className={`intro-screen fixed inset-0 z-[100] flex items-center justify-center bg-paper transition-opacity duration-700 ease-[var(--ease-out-soft)] ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="font-serif text-splash text-ink">
        <em className="italic">by</em>.s{letters(FIRST_FILL, 0)}s{letters(SECOND_FILL, FIRST_FILL.length)}
      </span>
    </div>
  );
}
