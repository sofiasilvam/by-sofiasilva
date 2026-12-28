import { FeaturedProjects } from "@/components/FeaturedProjects";
import { TypingWordmark } from "@/components/TypingWordmark";
import { FEATURED_PROJECTS_ID } from "@/lib/site";

export function Hero() {
  return (
    <section className="flex flex-col">
      <div className="flex min-h-[calc(100svh-var(--spacing-hero-peek))] flex-col items-center justify-end px-gutter pb-hero-gap-sm pt-header text-center md:pb-hero-gap md:pt-header-lg">
        <h1 className="whitespace-nowrap text-wordmark tracking-[-0.02em] md:text-hero">
          <TypingWordmark />
        </h1>
      </div>
      <h2 id={FEATURED_PROJECTS_ID} className="sr-only">
        Featured projects
      </h2>
      <div className="md:pb-4">
        <FeaturedProjects />
      </div>
    </section>
  );
}
