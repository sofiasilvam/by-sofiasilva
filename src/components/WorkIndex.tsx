"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { ALL_FILTER, WORK_ENTRIES, WORK_FILTERS, type WorkEntry } from "@/lib/work-index";

const FILTER_PARAM = "type";
const FILTER_EVENT = "work-filter-change";
const ENTRY_SELECTOR = ".work-entry";
const IN_VIEW_THRESHOLD = 0.15;

const subscribe = (onChange: () => void) => {
  window.addEventListener(FILTER_EVENT, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(FILTER_EVENT, onChange);
    window.removeEventListener("popstate", onChange);
  };
};

const readFilter = () => {
  const requested = new URLSearchParams(window.location.search).get(FILTER_PARAM);
  return requested && WORK_FILTERS.some((filter) => filter.slug === requested) ? requested : ALL_FILTER.slug;
};

const readServerFilter = () => ALL_FILTER.slug;

function EntryCard({ entry, side }: { entry: WorkEntry; side: "left" | "right" }) {
  return (
    <li className="work-entry" data-side={side}>
      <Link href={entry.href} className="group block">
        <span className="work-entry-media relative block aspect-[3/2] overflow-hidden rounded-card bg-surface">
          <Image
            src={entry.image.src}
            alt={entry.image.alt}
            fill
            sizes="(min-width: 640px) 36vw, 100vw"
            className="work-entry-image object-cover"
          />
        </span>
        <span className="mt-3 flex items-baseline justify-between gap-4">
          <span className="font-serif text-label leading-tight">{entry.name}</span>
          <span className="text-right text-overlay text-ink-muted">{entry.discipline}</span>
        </span>
      </Link>
    </li>
  );
}

export function WorkIndex() {
  const active = useSyncExternalStore(subscribe, readFilter, readServerFilter);
  const rootRef = useRef<HTMLDivElement>(null);
  const shownFilter = useRef<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (shownFilter.current !== null && shownFilter.current !== active) root.dataset.filtered = "";
    shownFilter.current = active;
    const observer = new IntersectionObserver(
      (records) => {
        records.forEach((record) => {
          if (!record.isIntersecting) return;
          (record.target as HTMLElement).dataset.in = "";
          observer.unobserve(record.target);
        });
      },
      { threshold: IN_VIEW_THRESHOLD },
    );
    root.querySelectorAll(ENTRY_SELECTOR).forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, [active]);

  const choose = (slug: string) => {
    const url = new URL(window.location.href);
    if (slug === ALL_FILTER.slug) url.searchParams.delete(FILTER_PARAM);
    else url.searchParams.set(FILTER_PARAM, slug);
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(FILTER_EVENT));
  };

  const entries = active === ALL_FILTER.slug ? WORK_ENTRIES : WORK_ENTRIES.filter((entry) => entry.sections.includes(active));
  const left = entries.filter((_, index) => index % 2 === 0);
  const right = entries.filter((_, index) => index % 2 === 1);

  return (
    <div ref={rootRef} className="md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-[4vw]">
      <nav aria-label="Filter work" className="work-filter sticky top-0 z-10 -mx-gutter bg-paper px-gutter py-3 md:static md:mx-0 md:bg-transparent md:p-0 md:col-start-2 md:row-start-1">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 md:sticky md:top-[38svh] md:mt-[38svh] md:flex-col md:gap-0">
          {WORK_FILTERS.map((filter) => (
            <li key={filter.slug}>
              <button
                type="button"
                aria-pressed={active === filter.slug}
                onClick={() => choose(filter.slug)}
                className={`text-filter leading-tight transition-colors duration-300 ease-out-soft ${
                  active === filter.slug ? "text-ink" : "text-ink-faint hover:text-ink-muted"
                }`}
              >
                {filter.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <ul key={`left-${active}`} className="mt-10 flex flex-col gap-[8svh] md:col-start-1 md:row-start-1 md:mt-0">
        {left.map((entry) => (
          <EntryCard key={entry.slug} entry={entry} side="left" />
        ))}
        {right.map((entry) => (
          <span key={entry.slug} className="contents md:hidden">
            <EntryCard entry={entry} side="right" />
          </span>
        ))}
      </ul>
      <ul key={`right-${active}`} className="hidden flex-col gap-[8svh] md:col-start-3 md:row-start-1 md:flex md:pt-[24svh]">
        {right.map((entry) => (
          <EntryCard key={entry.slug} entry={entry} side="right" />
        ))}
      </ul>
    </div>
  );
}
