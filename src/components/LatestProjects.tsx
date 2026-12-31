import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { LATEST_PROJECTS } from "@/lib/home";
import { LATEST_TITLE } from "@/lib/site";

export function LatestProjects() {
  return (
    <section id="latest" aria-labelledby="latest-heading" className="px-gutter pb-section">
      <Reveal>
        <h2 id="latest-heading" className="text-center font-serif text-latest tracking-[-0.02em]">
          {LATEST_TITLE}
        </h2>
      </Reveal>
      <ul className="mt-[6svh]">
        {LATEST_PROJECTS.map((project) => (
          <li key={project.slug} className="sticky top-[8svh] mb-[10svh] md:top-[10svh]">
            <Link
              href={project.href}
              className="group relative mx-auto block aspect-[4/5] w-full overflow-hidden rounded-card bg-ink md:aspect-[16/10] md:w-latest-card"
            >
              <Image
                src={project.wide.src}
                alt={project.wide.alt}
                fill
                sizes="(min-width: 640px) 70vw, 100vw"
                className="hidden object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03] md:block"
              />
              <Image src={project.tall.src} alt={project.tall.alt} fill sizes="100vw" className="object-cover md:hidden" />
              <span aria-hidden="true" className="absolute inset-0 bg-scrim-soft" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-gutter text-center text-paper">
                <span className="font-serif text-latest-name leading-none">{project.name}</span>
                <span className="text-overlay font-medium">{project.discipline}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
