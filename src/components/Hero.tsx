import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Wordmark } from "@/components/Wordmark";

export function Hero() {
  return (
    <section className="flex min-h-[100svh] flex-col px-gutter pt-header pb-gutter">
      <p id="featured-projects" className="mt-6 mb-4">
        Featured projects
      </p>
      <FeaturedProjects />
      <h1 className="mt-auto -ml-[0.04em] whitespace-nowrap pt-10 text-wordmark tracking-[-0.02em]">
        <Wordmark />
      </h1>
    </section>
  );
}
