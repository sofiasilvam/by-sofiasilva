"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WorkSlide } from "@/lib/work-screens";

const IN_VIEW_THRESHOLD = 0.4;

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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-scrim-soft" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-scrim-strong to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-gutter pb-[5svh]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-[4vw]">
          <h3 className="pointer-events-auto font-serif text-section tracking-[-0.01em]">
            <Link href={href} className="hover:underline hover:underline-offset-8">
              {label}
            </Link>
          </h3>
          <div key={current.name} className="work-slide-text pointer-events-auto w-full max-w-(--spacing-work-tags) md:pb-[1.2svh] md:text-right">
            <Link href={current.href} className="block border-b border-paper pb-2 font-serif text-label font-semibold leading-tight hover:underline">
              {current.name}
            </Link>
            <ul>
              {current.tags.map((tag) => (
                <li key={tag} className="border-b border-line-inverse py-2 text-caption font-medium">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {slides.length > 1 ? (
          <div className="pointer-events-auto mt-[3svh] flex gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.name}
                type="button"
                aria-label={`Show ${slide.name}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
                className="group flex-1 py-2"
              >
                <span className="block h-progress overflow-hidden bg-line-inverse">
                  <span
                    key={index === active ? `${active}-on` : "off"}
                    className={`block h-full bg-paper ${index < active ? "w-full" : index === active ? "work-progress" : "w-0"}`}
                    style={{ animationPlayState: inView ? "running" : "paused" }}
                    onAnimationEnd={() => setActive((current) => (current + 1) % slides.length)}
                  />
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
