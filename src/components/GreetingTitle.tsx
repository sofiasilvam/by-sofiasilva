"use client";

import { type CSSProperties, useEffect, useRef } from "react";

const TILT_Y_DEG = 7;
const TILT_X_DEG = 5;
const SHIFT_X_PX = 14;
const SHIFT_Y_PX = 8;
const PERSPECTIVE_PX = 1400;
const EASING = 0.06;
const VISIBLE_THRESHOLD = 0.25;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type GreetingTitleProps = { id: string; lines: readonly string[]; italicWords: readonly string[]; tags: readonly string[] };

export function GreetingTitle({ id, lines, italicWords, tags }: GreetingTitleProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    const mouse = { x: 0.5, y: 0.5 };
    const tilt = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      tilt.x += (mouse.x - 0.5 - tilt.x) * EASING;
      tilt.y += (mouse.y - 0.5 - tilt.y) * EASING;
      title.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateY(${(tilt.x * TILT_Y_DEG).toFixed(2)}deg) rotateX(${(-tilt.y * TILT_X_DEG).toFixed(2)}deg) translate3d(${(tilt.x * SHIFT_X_PX).toFixed(1)}px, ${(tilt.y * SHIFT_Y_PX).toFixed(1)}px, 0)`;
      frame = window.requestAnimationFrame(tick);
    };
    const showTags = (event: PointerEvent) => {
      if (event.pointerType === "mouse") section.dataset.hover = "";
    };
    const hideTags = () => {
      delete section.dataset.hover;
    };
    section.addEventListener("pointerenter", showTags);
    section.addEventListener("pointerleave", hideTags);
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse.x = event.clientX / window.innerWidth;
      mouse.y = event.clientY / window.innerHeight;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) section.dataset.in = "";
        else delete section.dataset.in;
        if (reduced) return;
        if (entry.isIntersecting && !frame) frame = window.requestAnimationFrame(tick);
        if (!entry.isIntersecting && frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: VISIBLE_THRESHOLD },
    );
    observer.observe(section);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      observer.disconnect();
      section.removeEventListener("pointerenter", showTags);
      section.removeEventListener("pointerleave", hideTags);
      window.removeEventListener("pointermove", onPointer);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  let wordIndex = 0;
  return (
    <div ref={sectionRef} className="greeting-tags relative">
      <h2 ref={titleRef} id={id} className="text-greeting tracking-[-0.025em] will-change-transform md:text-greeting-wide">
        {lines.map((line) => (
          <span key={line} className="flex justify-between gap-x-[0.24em] whitespace-nowrap">
            {line.split(" ").map((word) => {
              const index = wordIndex++;
              return (
                <span key={index} className="rise-word">
                  <span style={{ "--i": index } as CSSProperties}>
                    {italicWords.includes(word) ? <em className="italic">{word}</em> : word}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </h2>
      <ul aria-hidden="true" className="pointer-events-none">
        {tags.map((tag, index) => (
          <li key={tag} className="skill-tag" style={{ "--i": index } as CSSProperties}>
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}
