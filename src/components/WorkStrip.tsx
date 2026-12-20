import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS } from "@/lib/projects";

export function WorkStrip() {
  return (
    <ol
      aria-label="Selected projects"
      className="-mx-gutter flex scroll-pl-gutter snap-x snap-mandatory gap-3 overflow-x-auto px-gutter [touch-action:pan-x] [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 md:[touch-action:auto]"
    >
      {PROJECTS.map((project) => (
        <li key={project.slug} className="w-[72vw] shrink-0 snap-start md:w-auto">
          <ProjectCard project={project} sizes="(min-width: 768px) 20vw, 72vw" />
        </li>
      ))}
    </ol>
  );
}
