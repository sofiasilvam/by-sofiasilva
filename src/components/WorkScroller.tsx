"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WORK_ENTRIES } from "@/lib/work-index";

const ACTIVE_LINE_MARGIN = "-50% 0px -50% 0px";

export function WorkScroller() {
  const [active, setActive] = useState(WORK_ENTRIES[0]?.slug ?? "");
  const listRef = useRef<HTMLOListElement>(null);
  const namesRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const names = namesRef.current;
    const current = names?.querySelector<HTMLElement>(`[data-name="${active}"]`);
    if (!names || !current || names.scrollWidth <= names.clientWidth) return;
    names.scrollTo({ left: current.offsetLeft - names.offsetLeft, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (records) => {
        records.forEach((record) => {
          const slug = (record.target as HTMLElement).dataset.slug;
          if (record.isIntersecting && slug) setActive(slug);
        });
      },
      { rootMargin: ACTIVE_LINE_MARGIN },
    );
    list.querySelectorAll("[data-slug]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (slug: string) => {
    listRef.current?.querySelector(`[data-slug="${slug}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="md:grid md:grid-cols-[1fr_var(--spacing-work-rail)] md:gap-x-gutter">
      <nav aria-label="Projects" className="sticky top-0 z-10 -mx-gutter bg-paper px-gutter py-4 md:static md:m-0 md:bg-transparent md:p-0">
        <ul ref={namesRef} className="flex [scrollbar-width:none] gap-x-5 overflow-x-auto md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center md:gap-0 md:overflow-visible md:pl-[8vw]">
          {WORK_ENTRIES.map((entry) => {
            const isActive = entry.slug === active;
            return (
              <li key={entry.slug} data-name={entry.slug} className="shrink-0">
                <button
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => jumpTo(entry.slug)}
                  className={`flex items-center gap-4 text-work-name transition-colors duration-500 ease-out-soft ${isActive ? "text-ink" : "text-ink-faint hover:text-ink-muted"}`}
                >
                  {entry.name}
                  <span
                    aria-hidden="true"
                    className={`hidden h-px bg-ink-faint transition-[width] duration-500 ease-out-soft md:block ${isActive ? "w-8" : "w-0"}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      <ol ref={listRef} className="mt-6 flex flex-col gap-3 md:mt-0 md:py-[50svh]">
        {WORK_ENTRIES.map((entry) => (
          <li key={entry.slug} data-slug={entry.slug}>
            <Link href={entry.href} className="group block" aria-label={entry.name}>
              <span className="relative block aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src={entry.image.src}
                  alt={entry.image.alt}
                  fill
                  sizes="(min-width: 640px) 24vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
