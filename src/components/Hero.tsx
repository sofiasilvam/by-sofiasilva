import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Wordmark } from "@/components/Wordmark";

export function Hero() {
  return (
    <section className="flex min-h-[100svh] flex-col px-gutter pt-header pb-gutter">
      <p id="featured-projects" className="mt-6 mb-4">
        Featured projects
      </p>
      <FeaturedProjects />
      <div className="mt-auto pt-10">
        <h1 className="text-body">Graphic designer. Branding, web and UX/UI.</h1>
        <p aria-hidden="true" className="-ml-[0.04em] whitespace-nowrap text-wordmark tracking-[-0.02em]">
          <Wordmark />
        </p>
      </div>
    </section>
  );
}
