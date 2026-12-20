import Image from "next/image";
import { PROJECTS } from "@/lib/projects";

const INDEX_PAD = 2;

export function WorkStrip() {
  return (
    <ol
      id="work"
      aria-label="Work"
      className="-mx-gutter flex snap-x snap-mandatory scroll-pl-gutter gap-3 overflow-x-auto px-gutter [touch-action:pan-x] [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 md:[touch-action:auto]"
    >
      {PROJECTS.map((project, index) => (
        <li key={project.slug} className="w-[72vw] shrink-0 snap-start md:w-auto">
          <a href={`#${project.slug}`} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 768px) 20vw, 72vw"
                className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 grid grid-cols-[2.25rem_1fr] text-[0.875rem] leading-snug">
              <span>{String(index + 1).padStart(INDEX_PAD, "0")}.</span>
              <span>
                <span className="block">{project.name}</span>
                <span className="block text-ink-muted">{project.discipline}</span>
                {project.academic ? <span className="block text-ink-muted">Academic project</span> : null}
              </span>
            </div>
          </a>
        </li>
      ))}
    </ol>
  );
}
