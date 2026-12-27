import { ProjectCard } from "@/components/ProjectCard";
import { FEATURED_PROJECTS } from "@/lib/projects";

export function FeaturedProjects() {
  return (
    <ol
      aria-labelledby="featured-projects"
      className="mt-12 flex snap-x snap-mandatory gap-1 overflow-x-auto [touch-action:pan-x] [scrollbar-width:none] md:mt-16 md:grid md:grid-cols-4 md:overflow-visible"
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
            captionInset
            sizes="(min-width: 768px) 25vw, 72vw"
          />
        </li>
      ))}
    </ol>
  );
}
