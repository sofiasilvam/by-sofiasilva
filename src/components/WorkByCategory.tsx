"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  CATEGORIES_WITH_PROJECTS,
  CATEGORY_FEATURES,
  CATEGORY_SHORT_LABELS,
  type Category,
  projectsInByHighlight,
} from "@/lib/projects";

export function WorkByCategory() {
  const [active, setActive] = useState<Category>(CATEGORIES_WITH_PROJECTS[0]);
  const [showAll, setShowAll] = useState(false);
  const feature = CATEGORY_FEATURES[active];
  const projects = projectsInByHighlight(active);
  const opensPage = feature?.href.startsWith("/photography") ?? false;

  const choose = (category: Category) => {
    if (category === active) return;
    setActive(category);
    setShowAll(false);
  };

  return (
    <div className="px-works-inset">
      <p className="font-serif text-label">Works</p>
      <div className="mt-[8svh] flex items-start justify-between pl-[4vw]">
        <ul className="flex w-works-list flex-col">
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
                  className={`w-full whitespace-nowrap pl-[1.5vw] text-left font-serif text-works transition-colors duration-300 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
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
        <div id="work-feature" aria-live="polite" className="w-works-image">
          {feature ? (
            <Link
              key={active}
              href={feature.href}
              className="group block animate-card-in"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  fill
                  sizes="30vw"
                  className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          ) : null}
          {opensPage && feature ? (
            <Link
              href={feature.href}
              className="mt-4 inline-block font-serif text-[1rem] text-ink-muted underline underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink"
            >
              {`See all ${active} projects`}
            </Link>
          ) : (
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="work-all"
              onClick={() => setShowAll((value) => !value)}
              className="mt-4 font-serif text-[1rem] text-ink-muted underline underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {showAll ? "Show fewer" : `See all ${active} projects`}
            </button>
          )}
        </div>
      </div>
      {showAll && !opensPage ? (
        <ol
          id="work-all"
          aria-label={`${active} projects`}
          className="mt-16 grid grid-cols-4 gap-6"
        >
          {projects.map((project) => (
            <li key={`${active}-${project.slug}`} className="animate-card-in">
              <ProjectCard
                project={project}
                image={project.categoryImages?.[active]}
                sizes="18rem"
              />
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
