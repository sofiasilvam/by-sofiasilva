"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  CATEGORIES_WITH_PROJECTS,
  CATEGORY_COVERS,
  type Category,
  projectsInByHighlight,
} from "@/lib/projects";

const VISIBLE_SLOTS = 3;

const CAROUSEL_ITEM =
  "w-carousel-card shrink-0 snap-center transition-transform duration-500 ease-out-soft md:w-carousel-card-md xl:w-full xl:transition-none";
const CAROUSEL_INACTIVE =
  "max-xl:origin-top max-xl:translate-y-10 max-xl:scale-[0.8]";

const SLOT_CLASSES = [
  "xl:col-start-1 xl:row-start-1 xl:self-start",
  "xl:col-start-5 xl:row-start-1 xl:self-start",
  "xl:col-start-5 xl:row-start-2 xl:self-end",
  "xl:col-start-1 xl:row-start-2 xl:self-end",
  "xl:col-start-2 xl:row-start-1 xl:self-end",
  "xl:col-start-4 xl:row-start-2 xl:self-start",
  "xl:col-start-4 xl:row-start-1 xl:self-end",
  "xl:col-start-2 xl:row-start-2 xl:self-start",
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

  const [centered, setCentered] = useState(0);
  const carousel = useRef<HTMLOListElement>(null);

  const choose = (category: Category) => {
    if (category === active) return;
    setActive(category);
    setShowAll(false);
    setCentered(0);
    carousel.current?.scrollTo({ left: 0 });
  };

  const trackCenter = () => {
    const list = carousel.current;
    if (!list) return;
    const middle = list.scrollLeft + list.clientWidth / 2;
    const items = Array.from(list.children) as HTMLElement[];
    const distances = items.map((item) =>
      Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle),
    );
    setCentered(distances.indexOf(Math.min(...distances)));
  };

  const itemClass = (position: number) =>
    `${CAROUSEL_ITEM} ${position === centered ? "" : CAROUSEL_INACTIVE} ${SLOT_CLASSES[position % SLOT_CLASSES.length]}`;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="px-gutter py-section"
    >
      <h2
        id="work-heading"
        className="mb-8 text-category leading-none tracking-[-0.02em] xl:sr-only"
      >
        Work
      </h2>
      <div className="grid gap-10 xl:h-[50rem] xl:grid-cols-[minmax(0,11rem)_minmax(0,11rem)_1fr_minmax(0,11rem)_minmax(0,11rem)] xl:grid-rows-2 xl:gap-x-6 xl:gap-y-12">
        <div className="flex flex-col items-start xl:col-start-3 xl:row-span-2 xl:row-start-1 xl:items-center xl:justify-center">
          <ul className="flex flex-col items-start xl:items-center">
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
                    className={`whitespace-nowrap text-body transition-colors xl:font-serif xl:text-category duration-300 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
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
              className="mt-4 text-[0.9375rem] text-ink-muted underline xl:mt-8 underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {`See all ${active} projects`}
            </Link>
          ) : hiddenCount > 0 ? (
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="work-projects"
              onClick={() => setShowAll((value) => !value)}
              className="mt-4 text-[0.9375rem] text-ink-muted underline xl:mt-8 underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {showAll ? "Show fewer" : `See all ${active} projects`}
            </button>
          ) : null}
        </div>
        <ol
          id="work-projects"
          aria-live="polite"
          aria-label={`${active} projects`}
          ref={carousel}
          onScroll={trackCenter}
          className="-mx-gutter flex snap-x snap-mandatory items-start gap-6 overflow-x-auto px-carousel-inset pb-10 [touch-action:pan-x] [scrollbar-width:none] md:px-carousel-inset-md xl:contents"
        >
          {cover ? (
            <li key={`${active}-cover`} className={itemClass(0)}>
              <Link href={cover.href} className="group block animate-card-in">
                <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
                  <Image
                    src={cover.image.src}
                    alt={cover.image.alt}
                    fill
                    sizes="(min-width: 1280px) 11rem, (min-width: 768px) 34vw, 62vw"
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
              <div className="animate-card-in">
                <ProjectCard
                  project={project}
                  image={project.categoryImages?.[active]}
                  sizes="(min-width: 1280px) 11rem, (min-width: 768px) 34vw, 62vw"
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
