import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Wordmark } from "@/components/Wordmark";
import { INTRO } from "@/lib/site";

export function Hero() {
  return (
    <section className="pt-header">
      <div className="flex flex-col items-center px-gutter pt-10 text-center md:pt-14">
        <h1 className="whitespace-nowrap text-hero tracking-[-0.02em]">
          <Wordmark />
        </h1>
        <p className="mt-6 max-w-[38rem] font-serif text-[1rem] leading-snug md:text-[1.0625rem]">
          {INTRO}
        </p>
      </div>
      <h2 id="featured-projects" className="sr-only">
        Featured projects
      </h2>
      <FeaturedProjects />
    </section>
  );
}
