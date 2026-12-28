"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WorkSlide } from "@/lib/work-screens";

const SLIDE_INTERVAL_MS = 4000;
const IN_VIEW_THRESHOLD = 0.4;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type WorkSlideshowProps = { label: string; href: string; slides: readonly WorkSlide[] };

export function WorkSlideshow({ label, href, slides }: WorkSlideshowProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) root.dataset.in = "";
      },
      { threshold: IN_VIEW_THRESHOLD },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || slides.length < 2 || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [inView, slides.length]);

  const current = slides[active];

  return (
    <div ref={rootRef} className="work-screen relative h-svh min-h-hero-min overflow-hidden bg-ink text-paper">
      <Link href={current.href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.name}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out-soft ${index === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={slide.wide.src} alt="" fill sizes="100vw" className="hidden object-cover md:block" />
            <Image
              src={(slide.tall ?? slide.wide).src}
              alt=""
              fill
              sizes="100vw"
              className={`md:hidden ${slide.tall ? "object-cover" : "object-contain object-[50%_30%]"}`}
            />
          </div>
        ))}
      </Link>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-scrim-strong to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-6 px-gutter pb-[6svh] md:flex-row md:items-end md:gap-[4vw]">
        <h3 className="pointer-events-auto font-serif text-section tracking-[-0.01em]">
          <Link href={href} className="hover:underline hover:underline-offset-8">
            {label}
          </Link>
        </h3>
        <div key={current.name} className="work-slide-text pointer-events-auto w-full max-w-(--spacing-work-tags) md:pb-[1.2svh]">
          <Link href={current.href} className="block border-b border-line-inverse pb-2 font-serif text-nav hover:underline">
            {current.name}
          </Link>
          <ul className="mt-1">
            {current.tags.map((tag) => (
              <li key={tag} className="border-b border-line-inverse py-1.5 text-overlay text-paper-muted">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
