import { FeaturedProjects } from "@/components/FeaturedProjects";
import { TypingWordmark } from "@/components/TypingWordmark";

export function Hero() {
  return (
    <section className="flex flex-col">
      <div className="flex min-h-[calc(100svh-var(--spacing-hero-peek))] flex-col items-center justify-center px-gutter pt-header md:justify-end md:pb-hero-gap text-center md:pt-header-lg">
        <h1 className="whitespace-nowrap text-hero tracking-[-0.02em]">
          <TypingWordmark />
        </h1>
      </div>
      <h2 id="featured-projects" className="sr-only">
        Featured projects
      </h2>
      <div className="md:pb-4">
        <FeaturedProjects />
      </div>
    </section>
  );
}
