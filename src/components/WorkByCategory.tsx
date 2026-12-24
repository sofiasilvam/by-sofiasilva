"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  CATEGORIES_WITH_PROJECTS,
  CATEGORY_COVERS,
  type Category,
  projectsInByHighlight,
} from "@/lib/projects";

const VISIBLE_SLOTS = 3;

const SLOT_CLASSES = [
  "col-start-1 row-start-1 self-start",
  "col-start-5 row-start-1 self-start",
  "col-start-5 row-start-2 self-end",
  "col-start-1 row-start-2 self-end",
  "col-start-2 row-start-1 self-end",
  "col-start-4 row-start-2 self-start",
  "col-start-4 row-start-1 self-end",
  "col-start-2 row-start-2 self-start",
] as const;

export function WorkByCategory() {
  const [active, setActive] = useState<Category>(CATEGORIES_WITH_PROJECTS[0]);
  const [showAll, setShowAll] = useState(false);
  const allProjects = projectsInByHighlight(active);
  const cover = CATEGORY_COVERS[active];
  const slotOffset = cover ? 1 : 0;
  const hiddenCount = Math.max(
    0,
    allProjects.length - (VISIBLE_SLOTS - slotOffset),
  );
  const projects = showAll
    ? allProjects
    : allProjects.slice(0, allProjects.length - hiddenCount);

  const choose = (category: Category) => {
    if (category === active) return;
    setActive(category);
    setShowAll(false);
  };

  const itemClass = (position: number) =>
    `animate-card-in ${SLOT_CLASSES[position % SLOT_CLASSES.length]}`;

  return (
    <>
      <div className="grid h-[50rem] grid-cols-[minmax(0,11rem)_minmax(0,11rem)_1fr_minmax(0,11rem)_minmax(0,11rem)] grid-rows-2 gap-x-6 gap-y-12">
        <div className="col-start-3 row-span-2 row-start-1 flex flex-col items-center justify-center">
          <ul className="flex flex-col items-center">
            {CATEGORIES_WITH_PROJECTS.map((category) => {
              const isActive = category === active;
              return (
                <li key={category}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="work-projects"
                    onClick={() => choose(category)}
                    onMouseEnter={() => choose(category)}
                    onFocus={() => choose(category)}
                    className={`whitespace-nowrap font-serif text-category transition-colors duration-300 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                      isActive ? "text-ink" : "text-ink-faint hover:text-ink"
                    }`}
                  >
                    {category}
                  </button>
                </li>
              );
            })}
          </ul>
          {cover ? (
            <Link
              href={cover.href}
              className="mt-8 text-[0.9375rem] text-ink-muted underline underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {`See all ${active} projects`}
            </Link>
          ) : hiddenCount > 0 ? (
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="work-projects"
              onClick={() => setShowAll((value) => !value)}
              className="mt-8 text-[0.9375rem] text-ink-muted underline underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {showAll ? "Show fewer" : `See all ${active} projects`}
            </button>
          ) : null}
        </div>
        <ol
          id="work-projects"
          aria-live="polite"
          aria-label={`${active} projects`}
          className="contents"
        >
          {cover ? (
            <li key={`${active}-cover`} className={itemClass(0)}>
              <Link href={cover.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
                  <Image
                    src={cover.image.src}
                    alt={cover.image.alt}
                    fill
                    sizes="11rem"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-[0.875rem] leading-snug">
                  <span className="block">{cover.title}</span>
                  <span className="block text-ink-muted">{cover.detail}</span>
                </p>
              </Link>
            </li>
          ) : null}
          {projects.map((project, index) => (
            <li
              key={`${active}-${project.slug}`}
              className={itemClass(index + slotOffset)}
            >
              <ProjectCard
                project={project}
                image={project.categoryImages?.[active]}
                sizes="11rem"
              />
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
