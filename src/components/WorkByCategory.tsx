"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { CATEGORIES_WITH_PROJECTS, type Category, projectsIn } from "@/lib/projects";

const SLOT_CLASSES = [
  "md:col-start-1 md:row-start-1 md:self-start",
  "md:col-start-3 md:row-start-1 md:self-start",
  "md:col-start-3 md:row-start-2 md:self-end",
  "md:col-start-1 md:row-start-2 md:self-end",
] as const;

export function WorkByCategory() {
  const [active, setActive] = useState<Category>(CATEGORIES_WITH_PROJECTS[0]);
  const projects = projectsIn(active);

  return (
    <section id="work" aria-labelledby="work-heading" className="px-gutter py-section">
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>
      <div className="grid gap-10 md:h-[50rem] md:grid-cols-[minmax(0,14rem)_1fr_minmax(0,14rem)] md:grid-rows-2 md:gap-x-8 md:gap-y-12">
        <ul className="flex flex-col items-start md:col-start-2 md:row-span-2 md:row-start-1 md:items-center md:justify-center">
          {CATEGORIES_WITH_PROJECTS.map((category) => {
            const isActive = category === active;
            return (
              <li key={category}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="work-projects"
                  onClick={() => setActive(category)}
                  onMouseEnter={() => setActive(category)}
                  onFocus={() => setActive(category)}
                  className={`font-serif text-category transition-colors duration-300 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                    isActive ? "text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {category}
                  <sup className="ml-1 align-super font-sans text-[0.8125rem]">
                    {projectsIn(category).length}
                  </sup>
                </button>
              </li>
            );
          })}
        </ul>
        <ol
          id="work-projects"
          aria-live="polite"
          aria-label={`${active} projects`}
          className="-mx-gutter flex scroll-pl-gutter snap-x snap-mandatory gap-3 overflow-x-auto px-gutter [touch-action:pan-x] [scrollbar-width:none] md:contents"
        >
          {projects.map((project, index) => (
            <li
              key={`${active}-${project.slug}`}
              className={`w-strip-card shrink-0 snap-start animate-card-in md:w-full ${SLOT_CLASSES[index % SLOT_CLASSES.length]}`}
            >
              <ProjectCard project={project} sizes="(min-width: 768px) 14rem, 72vw" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
