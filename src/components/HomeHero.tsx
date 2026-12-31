import Image from "next/image";
import { SiteNav } from "@/components/SiteNav";
import { HomeHeroMotion } from "@/components/HomeHeroMotion";
import { HERO_GRID, HERO_PHOTO } from "@/lib/home";
import { SCROLL_HINT, WORDMARK, WORDMARK_NAME_PARTS, WORDMARK_TEXT } from "@/lib/site";

const CENTER_INDEX = 4;

export function HomeHero() {
  const cells = [...HERO_GRID.slice(0, CENTER_INDEX), HERO_PHOTO, ...HERO_GRID.slice(CENTER_INDEX)];

  return (
    <section className="home-hero relative bg-ink">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="hero-grid absolute top-1/2 left-1/2 grid">
          {cells.map((photo, index) => (
            <div key={photo.src} className="relative overflow-hidden rounded-card">
              <Image
                src={photo.src}
                alt={index === CENTER_INDEX ? photo.alt : ""}
                fill
                priority={index === CENTER_INDEX}
                loading={index === CENTER_INDEX ? undefined : "eager"}
                sizes={index === CENTER_INDEX ? "100vw" : "40vw"}
                className="object-cover"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-scrim-soft" />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[22svh] bg-gradient-to-b from-scrim to-transparent" />
        <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-end px-gutter py-5 text-paper md:py-7">
          <SiteNav />
        </header>
        <h1 className="hero-name pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center px-gutter font-serif whitespace-nowrap text-paper">
          <span className="sr-only">{WORDMARK_TEXT}</span>
          <span aria-hidden="true">{WORDMARK.lead}</span>
          <em aria-hidden="true" className="flex italic">
            {WORDMARK.open}
            {WORDMARK_NAME_PARTS.map((part, index) => (
              <span key={index} className="flex">
                {part.initial}
                <span className="hero-name-grow inline-block overflow-hidden">{part.rest}</span>
              </span>
            ))}
            {WORDMARK.close}
          </em>
        </h1>
        <p className="hero-hint absolute inset-x-0 bottom-6 text-center font-serif text-overlay text-paper md:bottom-8">
          ( {SCROLL_HINT} )
        </p>
      </div>
      <HomeHeroMotion />
    </section>
  );
}
