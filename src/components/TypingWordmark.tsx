"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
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
const SHORT_LETTER = "s";
const SINK_START = 0.15;
const SINK_SPAN = 0.45;
const SINK_RANGE = 2.1;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener("abort", () => window.clearTimeout(timer), { once: true });
  });
}

export function TypingWordmark() {
  const [typed, setTyped] = useState(TOTAL_LETTERS);
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.max(0, window.scrollY - window.innerHeight * SINK_START) / (window.innerHeight * SINK_SPAN);
      root.style.setProperty("--sink", (progress * SINK_RANGE).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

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

  const lead = [...WORDMARK.lead].map((char) => ({ char, hidden: false }));
  const fill = (letters: string[], offset: number) =>
    letters.map((char, index) => ({ char, hidden: typed <= offset + index }));
  const tail = [
    { char: WORDMARK.open, hidden: false },
    { char: SHORT_LETTER, hidden: false },
    ...fill(FIRST_FILL, 0),
    { char: SHORT_LETTER, hidden: false },
    ...fill(SECOND_FILL, FIRST_FILL.length),
    { char: WORDMARK.close, hidden: false },
  ];
  const lastIndex = lead.length + tail.length - 1;
  const render = (chars: { char: string; hidden: boolean }[], offset: number) =>
    chars.map(({ char, hidden }, index) => {
      const position = offset + index;
      return (
        <span
          key={position}
          hidden={hidden}
          className="logo-letter"
          style={{ "--i": position, "--k": lastIndex - position } as CSSProperties}
        >
          {char}
        </span>
      );
    });

  return (
    <span ref={rootRef} className="relative inline-block font-serif">
      <span className="sr-only">{WORDMARK_TEXT}</span>
      <Wordmark className="invisible" />
      <span aria-hidden="true" className="absolute inset-y-0 left-0 whitespace-nowrap">
        {render(lead, 0)}
        <em className="italic">{render(tail, lead.length)}</em>
      </span>
    </span>
  );
}
