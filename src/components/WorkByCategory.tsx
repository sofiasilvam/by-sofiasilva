"use client";

import Image from "next/image";
import Link from "next/link";
import { type MouseEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import {
  CATEGORIES_WITH_PROJECTS,
  CATEGORY_FEATURES,
  CATEGORY_SHORT_LABELS,
  type Category,
} from "@/lib/projects";
import { sectionHref } from "@/lib/sections";

const HOVER_INTENT_MS = 120;

type Pointer = { x: number; y: number; time: number };

function isStale(point: Pointer) {
  return performance.now() - point.time > HOVER_INTENT_MS;
}

function isHeadingTo(target: DOMRect, from: Pointer, to: Pointer) {
  const dx = to.x - from.x;
  const run = target.left - from.x;
  if (dx <= 0 || run <= 0) return false;
  const slope = (to.y - from.y) / dx;
  return slope >= (target.top - from.y) / run && slope <= (target.bottom - from.y) / run;
}

export function WorkByCategory() {
  const [active, setActive] = useState<Category>(CATEGORIES_WITH_PROJECTS[0]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const featureRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ previous?: Pointer; current?: Pointer }>({});
  const feature = CATEGORY_FEATURES[active];
  const activeLabel = CATEGORY_SHORT_LABELS[active] ?? active;
  const activeHref = sectionHref(active) ?? "/#work";
  const lastPointer = useRef<string>("mouse");

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const choose = (category: Category) => {
    window.clearTimeout(hoverTimer.current);
    setActive(category);
  };

  const trackPointer = (event: MouseEvent<HTMLUListElement>) => {
    pointer.current = {
      previous: pointer.current.current,
      current: { x: event.clientX, y: event.clientY, time: event.timeStamp },
    };
  };

  const aimingAtFeature = () => {
    const { previous, current } = pointer.current;
    const target = featureRef.current?.getBoundingClientRect();
    if (!previous || !current || !target) return false;
    if (isStale(current)) return false;
    return isHeadingTo(target, previous, current);
  };

  const chooseOnRest = (category: Category) => {
    window.clearTimeout(hoverTimer.current);
    const settle = () => {
      if (aimingAtFeature()) {
        hoverTimer.current = window.setTimeout(settle, HOVER_INTENT_MS);
        return;
      }
      setActive(category);
    };
    hoverTimer.current = window.setTimeout(settle, HOVER_INTENT_MS);
  };

  const cancelRest = () => window.clearTimeout(hoverTimer.current);

  return (
    <div className="px-gutter md:px-works-inset">
      <p className="font-serif text-label">Works</p>
      <div className="mt-8 flex flex-col gap-10 md:mt-[8svh] md:flex-row md:items-start md:justify-between md:pl-[4vw]">
        <ul className="flex flex-col md:w-works-list" onMouseMove={trackPointer}>
          {CATEGORIES_WITH_PROJECTS.map((category) => {
            const isActive = category === active;
            return (
              <li key={category} className="border-b border-ink-faint">
                <Link
                  href={sectionHref(category) ?? "/#work"}
                  aria-current={isActive ? "true" : undefined}
                  onPointerDown={(event: PointerEvent) => {
                    lastPointer.current = event.pointerType;
                  }}
                  onClick={(event) => {
                    if (lastPointer.current === "touch" && !isActive) {
                      event.preventDefault();
                      choose(category);
                    }
                  }}
                  onMouseEnter={() => chooseOnRest(category)}
                  onMouseLeave={cancelRest}
                  onFocus={() => choose(category)}
                  className={`block w-full whitespace-nowrap pl-[1.5vw] text-left font-serif text-[2.25rem] leading-[1.3] transition-colors duration-300 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:text-works ${
                    isActive
                      ? "font-semibold text-ink"
                      : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {CATEGORY_SHORT_LABELS[category] ?? category}
                </Link>
              </li>
            );
          })}
        </ul>
        <div id="work-feature" ref={featureRef} aria-live="polite" className="md:w-works-image">
          {feature ? (
            <Link key={active} href={activeHref} className="block animate-card-in" aria-label={`${activeLabel} projects`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Link>
          ) : null}
          <Link
            href={activeHref}
            className="mt-4 inline-block font-serif text-[1rem] text-ink-muted underline underline-offset-4 transition-colors duration-300 ease-out-soft hover:text-ink"
          >
            {`See all ${activeLabel} projects`}
          </Link>
        </div>
      </div>
    </div>
  );
}
