"use client";

import { useEffect, useRef, useState } from "react";

const WORD_INTERVAL_MS = 2200;
const IN_VIEW_THRESHOLD = 0.3;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type WorkTitleProps = { id: string; lead: string; words: readonly string[] };

export function WorkTitle({ id, lead, words }: WorkTitleProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.dataset.in = "";
      },
      { threshold: IN_VIEW_THRESHOLD },
    );
    observer.observe(root);
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return () => observer.disconnect();
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), WORD_INTERVAL_MS);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [words.length]);

  return (
    <h2 ref={rootRef} id={id} className="fade-up font-serif text-work-title tracking-[-0.02em]">
      <span className="sr-only">{`${lead} ${words.join(", ")}`}</span>
      <span aria-hidden="true" className="block">
        {lead}
      </span>
      <span aria-hidden="true" className="relative block overflow-hidden pb-[0.12em] italic">
        <span key={words[index]} className="work-title-word block">
          {words[index]}
        </span>
      </span>
    </h2>
  );
}
