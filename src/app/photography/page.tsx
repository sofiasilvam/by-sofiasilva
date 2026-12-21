import type { Metadata } from "next";
import Image from "next/image";
import { ContactBlock } from "@/components/ContactBlock";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { CATEGORY_COVERS, projectsIn } from "@/lib/projects";

const CATEGORY = "Photography";

export const metadata: Metadata = {
  title: `${CATEGORY}, by.sofiasilva`,
};

export default function PhotographyPage() {
  const cover = CATEGORY_COVERS[CATEGORY];
  const series = projectsIn(CATEGORY);

  return (
    <>
      <Header />
      <main className="pt-header">
        <section className="px-gutter pt-12 md:pt-16">
          <div className="grid gap-8 md:grid-cols-2 md:gap-gutter">
            <h1 className="text-category font-medium leading-none tracking-[-0.02em]">{CATEGORY}</h1>
            <div />
          </div>
          {cover ? (
            <figure className="-mx-gutter mt-8 md:mx-0 md:mt-16">
              <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line md:aspect-[2/1]">
                <Image
                  src={cover.image.src}
                  alt={cover.image.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-[55%_70%] md:object-[50%_80%]"
                />
              </div>
              <figcaption className="mt-3 px-gutter text-[0.875rem] leading-snug md:px-0">
                <span className="block">{cover.title}</span>
                <span className="block text-ink-muted">{cover.detail}</span>
              </figcaption>
            </figure>
          ) : null}
        </section>
        <section aria-labelledby="series-heading" className="px-gutter pt-section">
          <h2 id="series-heading" className="sr-only">
            Series
          </h2>
          <ul className="grid gap-x-3 gap-y-10 md:grid-cols-3">
            {series.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} sizes="(min-width: 768px) 33vw, 100vw" />
              </li>
            ))}
          </ul>
        </section>
        <div className="mt-section">
          <ContactBlock />
        </div>
      </main>
    </>
  );
}
