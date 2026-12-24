import { ProjectCard } from "@/components/ProjectCard";
import { FEATURED_PROJECTS } from "@/lib/projects";

export function FeaturedProjects() {
  return (
    <ol
      aria-labelledby="featured-projects"
      className="-mx-gutter flex scroll-pl-gutter snap-x snap-mandatory gap-3 overflow-x-auto px-gutter [touch-action:pan-x] [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0"
    >
      {FEATURED_PROJECTS.map((project) => (
        <li
          key={project.slug}
          className="w-strip-card shrink-0 snap-start md:w-auto"
        >
          <ProjectCard
            project={project}
            image={project.featuredImage ?? project.image}
            shape="featured"
            sizes="(min-width: 768px) 33vw, 72vw"
          />
        </li>
      ))}
    </ol>
  );
}
