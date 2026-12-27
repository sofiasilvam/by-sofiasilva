"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CATEGORIES_WITH_PROJECTS,
  CATEGORY_FEATURES,
  CATEGORY_SHORT_LABELS,
  type Category,
} from "@/lib/projects";

export function WorkByCategory() {
  const [active, setActive] = useState<Category>(CATEGORIES_WITH_PROJECTS[0]);
  const feature = CATEGORY_FEATURES[active];

  const choose = (category: Category) => {
    if (category !== active) setActive(category);
  };

  return (
    <div className="px-gutter md:px-works-inset">
      <p className="font-serif text-label">Works</p>
      <div className="mt-8 flex flex-col gap-10 md:mt-[8svh] md:flex-row md:items-start md:justify-between md:pl-[4vw]">
        <ul className="flex flex-col md:w-works-list">
          {CATEGORIES_WITH_PROJECTS.map((category) => {
            const isActive = category === active;
            return (
              <li key={category} className="border-b border-ink-faint">
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="work-feature"
                  onClick={() => choose(category)}
                  onMouseEnter={() => choose(category)}
                  onFocus={() => choose(category)}
                  className={`w-full whitespace-nowrap pl-[1.5vw] text-left font-serif text-[2.25rem] leading-[1.3] transition-colors duration-300 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:text-works ${
                    isActive
                      ? "font-semibold text-ink"
                      : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {CATEGORY_SHORT_LABELS[category] ?? category}
                </button>
              </li>
            );
          })}
        </ul>
        <div id="work-feature" aria-live="polite" className="md:w-works-image">
          {feature ? (
            <div key={active} className="animate-card-in">
              <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}
          <p className="mt-4 font-serif text-[1rem] text-ink-muted underline underline-offset-4">
            {`See all ${active} projects`}
          </p>
        </div>
      </div>
    </div>
  );
}
