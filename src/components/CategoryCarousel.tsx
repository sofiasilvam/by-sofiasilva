"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  CATEGORY_COVERS,
  type Category,
  projectsInByHighlight,
} from "@/lib/projects";

const VISIBLE_SLOTS = 3;
const CARD_SIZES = "(min-width: 768px) 34vw, 62vw";

const ITEM_CLASS =
  "w-carousel-card shrink-0 snap-center transition-transform duration-500 ease-out-soft motion-reduce:transition-none md:w-carousel-card-md";
const INACTIVE_CLASS = "origin-top translate-y-10 scale-[0.8]";

const LINK_CLASS =
  "mt-2 self-start px-gutter text-[0.9375rem] text-ink-muted underline underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

export function CategoryCarousel({ category }: { category: Category }) {
  const [showAll, setShowAll] = useState(false);
  const [centered, setCentered] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  const cover = CATEGORY_COVERS[category];
  const slotOffset = cover ? 1 : 0;
  const allProjects = projectsInByHighlight(category);
  const visibleCount = VISIBLE_SLOTS - slotOffset;
  const hiddenCount = Math.max(0, allProjects.length - visibleCount);
  const projects = showAll ? allProjects : allProjects.slice(0, visibleCount);

  const trackCenter = () => {
    const element = list.current;
    if (!element) return;
    const middle = element.scrollLeft + element.clientWidth / 2;
    const items = Array.from(element.children) as HTMLElement[];
    const distances = items.map((item) =>
      Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle),
    );
    setCentered(distances.indexOf(Math.min(...distances)));
  };

  const itemClass = (position: number) =>
    `${ITEM_CLASS} ${position === centered ? "" : INACTIVE_CLASS}`;

  return (
    <div className="flex flex-col">
      <ol
        ref={list}
        onScroll={trackCenter}
        aria-label={`${category} projects`}
        className="flex snap-x snap-mandatory items-start gap-6 overflow-x-auto px-carousel-inset pb-10 [scrollbar-width:none] [touch-action:pan-x_pan-y] md:px-carousel-inset-md"
      >
        {cover ? (
          <li className={itemClass(0)}>
            <Link href={cover.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
                <Image
                  src={cover.image.src}
                  alt={cover.image.alt}
                  fill
                  sizes={CARD_SIZES}
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-serif text-[0.9375rem] leading-snug">
                <span className="block">{cover.title}</span>
                <span className="block text-ink-muted">{cover.detail}</span>
              </p>
            </Link>
          </li>
        ) : null}
        {projects.map((project, index) => (
          <li key={project.slug} className={itemClass(index + slotOffset)}>
            <ProjectCard
              project={project}
              image={project.categoryImages?.[category]}
              sizes={CARD_SIZES}
            />
          </li>
        ))}
      </ol>
      {cover ? (
        <Link href={cover.href} className={LINK_CLASS}>
          {`See all ${category} projects`}
        </Link>
      ) : hiddenCount > 0 ? (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((value) => !value)}
          className={LINK_CLASS}
        >
          {showAll ? "Show fewer" : `See all ${category} projects`}
        </button>
      ) : null}
    </div>
  );
}
