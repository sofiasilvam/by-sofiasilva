"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WorkCard } from "@/lib/work-screens";

const PREVIEW_INTERVAL_MS = 850;
const IN_VIEW_THRESHOLD = 0.6;
const STAGGER_MS = 90;
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type WorkCardItemProps = { card: WorkCard; order: number };

export function WorkCardItem({ card, order }: WorkCardItemProps) {
  const rootRef = useRef<HTMLLIElement>(null);
  const [open, setOpen] = useState(false);
  const [finePointer, setFinePointer] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const fine = window.matchMedia(FINE_POINTER_QUERY).matches;
    setFinePointer(fine);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.dataset.in = "";
        if (!fine) setOpen(entry.isIntersecting && entry.intersectionRatio >= IN_VIEW_THRESHOLD);
      },
      { threshold: [0, IN_VIEW_THRESHOLD] },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % card.previews.length), PREVIEW_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [open, card.previews.length]);

  const preview = card.previews[index];

  return (
    <li
      ref={rootRef}
      className="fade-up w-full md:w-work-card"
      style={{ transitionDelay: `${order * STAGGER_MS}ms` }}
      onPointerEnter={finePointer ? () => setOpen(true) : undefined}
      onPointerLeave={finePointer ? () => setOpen(false) : undefined}
    >
      <Link href={card.href} className="group block" onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface">
          <Image
            src={card.cover.src}
            alt={card.cover.alt}
            fill
            sizes="(min-width: 640px) 30vw, 90vw"
            className={`object-cover ${card.cover.position ?? ""} transition-opacity duration-500 ease-out-soft ${open ? "opacity-0" : "opacity-100"}`}
          />
          <div aria-hidden="true" className={`absolute inset-0 transition-opacity duration-500 ease-out-soft ${open ? "opacity-100" : "opacity-0"}`}>
            {card.previews.map((photo, photoIndex) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 640px) 30vw, 90vw"
                className={`object-contain p-[9%] ${photoIndex === index ? "visible" : "invisible"}`}
              />
            ))}
            <span className="absolute top-4 left-4 rounded-pill bg-paper px-3 py-1 text-overlay tabular-nums">
              {index + 1}/{card.previews.length}
            </span>
            <span className="absolute right-4 bottom-4 rounded-pill bg-paper px-4 py-1.5 text-overlay">Open →</span>
          </div>
          <span className="sr-only">{preview.alt}</span>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-label leading-tight group-hover:underline group-hover:underline-offset-4">{card.label}</h3>
        </div>
        <p className="mt-1 text-overlay text-ink-muted">{card.projects.join(" · ")}</p>
      </Link>
    </li>
  );
}
