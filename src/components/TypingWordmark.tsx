"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "@/components/Wordmark";
import { WORDMARK, WORDMARK_TEXT } from "@/lib/site";

const FIRST_FILL = ["o", "f", "i", "a"];
const SECOND_FILL = ["i", "l", "v", "a"];
const TOTAL_LETTERS = FIRST_FILL.length + SECOND_FILL.length;
const START_DELAY_MS = 5500;
const FULL_HOLD_MS = 3200;
const ERASE_MS = 55;
const SHORT_HOLD_MS = 1100;
const TYPE_MS = 110;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener("abort", () => window.clearTimeout(timer), { once: true });
  });
}

export function TypingWordmark() {
  const [typed, setTyped] = useState(TOTAL_LETTERS);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const controller = new AbortController();
    const { signal } = controller;
    const run = async () => {
      await wait(START_DELAY_MS - FULL_HOLD_MS, signal);
      while (!signal.aborted) {
        await wait(FULL_HOLD_MS, signal);
        for (let count = TOTAL_LETTERS - 1; count >= 0 && !signal.aborted; count -= 1) {
          setTyped(count);
          await wait(ERASE_MS, signal);
        }
        await wait(SHORT_HOLD_MS, signal);
        for (let count = 1; count <= TOTAL_LETTERS && !signal.aborted; count += 1) {
          setTyped(count);
          await wait(TYPE_MS, signal);
        }
      }
    };
    run();
    return () => controller.abort();
  }, []);

  const letters = (fill: string[], offset: number) =>
    fill.map((letter, index) => (
      <span key={`${offset}-${index}`} hidden={typed <= offset + index}>
        {letter}
      </span>
    ));

  return (
    <span className="relative inline-block font-serif">
      <span className="sr-only">{WORDMARK_TEXT}</span>
      <Wordmark className="invisible" />
      <span aria-hidden="true" className="absolute inset-y-0 left-0 whitespace-nowrap">
        {WORDMARK.lead}
        <em className="italic">
          {WORDMARK.open}s{letters(FIRST_FILL, 0)}s{letters(SECOND_FILL, FIRST_FILL.length)}
          {WORDMARK.close}
        </em>
      </span>
    </span>
  );
}
