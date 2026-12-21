"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CATEGORIES_WITH_PROJECTS,
  type Category,
  type Project,
  projectHref,
  projectsIn,
} from "@/lib/projects";

const FIRST_CATEGORY = CATEGORIES_WITH_PROJECTS[0];

function InlineImage({ project }: { project: Project }) {
  const image = (
    <Image
      key={project.slug}
      src={project.image.src}
      alt={project.image.alt}
      fill
      sizes="(min-width: 768px) 16rem, 40vw"
      className="animate-card-in object-cover"
    />
  );
  return (
    <span className="relative mx-[0.12em] inline-block h-[1.2em] w-[3em] translate-y-[0.18em] overflow-hidden rounded-media bg-line align-baseline">
      {project.gallery ? (
        <Link href={projectHref(project)} aria-label={`View ${project.name}`} className="absolute inset-0">
          {image}
        </Link>
      ) : (
        image
      )}
    </span>
  );
}

export function WorkByCategory() {
  const [category, setCategory] = useState<Category>(FIRST_CATEGORY);
  const projects = projectsIn(category);
  const [slug, setSlug] = useState(projects[0].slug);
  const project = projects.find((item) => item.slug === slug) ?? projects[0];

  const chooseCategory = (next: Category) => {
    setCategory(next);
    setSlug(projectsIn(next)[0].slug);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="flex min-h-[100svh] flex-col px-gutter py-gutter"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <h2 id="work-heading">Work</h2>
        <ul aria-label="Categories" className="flex flex-wrap md:justify-end">
          {CATEGORIES_WITH_PROJECTS.map((item, index) => {
            const isActive = item === category;
            return (
              <li key={item}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => chooseCategory(item)}
                  className={`transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    isActive ? "text-ink" : "text-ink-faint"
                  }`}
                >
                  {item}
                </button>
                {index < CATEGORIES_WITH_PROJECTS.length - 1 && <span className="mr-[0.3em] text-ink-faint">,</span>}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center py-section text-center">
        <p aria-live="polite" className="font-serif text-category">
          {category}( <InlineImage project={project} /> ){project.name}
        </p>
        <ul aria-label={`${category} projects`} className="mt-10 text-lead">
          {projects.map((item) => {
            const isActive = item.slug === project.slug;
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSlug(item.slug)}
                  onMouseEnter={() => setSlug(item.slug)}
                  onFocus={() => setSlug(item.slug)}
                  className={`transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    isActive ? "text-ink" : "text-ink-faint"
                  }`}
                >
                  {item.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex items-end justify-between gap-8 text-[0.875rem] leading-snug">
        <p>{project.discipline}</p>
        <p className="text-right">{project.credit}</p>
      </div>
    </section>
  );
}
