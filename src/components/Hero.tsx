import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Wordmark } from "@/components/Wordmark";
import { INTRO } from "@/lib/site";

export function Hero() {
  return (
    <section className="flex flex-col pt-header md:min-h-[100svh] md:pt-header-lg">
      <div className="flex flex-col items-center px-gutter pt-10 text-center md:pt-[4svh]">
        <h1 className="whitespace-nowrap text-hero tracking-[-0.02em]">
          <Wordmark />
        </h1>
        <p className="mt-4 max-w-intro font-serif text-intro leading-normal max-md:max-w-[38rem]">
          {INTRO}
        </p>
      </div>
      <h2 id="featured-projects" className="sr-only">
        Featured projects
      </h2>
      <div className="mt-12 md:mt-auto md:pt-[6svh] md:pb-4">
        <FeaturedProjects />
      </div>
    </section>
  );
}
