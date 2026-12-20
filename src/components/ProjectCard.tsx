import Image from "next/image";
import { type Project, projectNumber } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  sizes: string;
};

export function ProjectCard({ project, sizes }: ProjectCardProps) {
  return (
    <a href={`#${project.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-line">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3 grid grid-cols-[2.25rem_1fr] text-[0.875rem] leading-snug">
        <span>{projectNumber(project)}.</span>
        <span>
          <span className="block">{project.name}</span>
          <span className="block text-ink-muted">{project.discipline}</span>
          {project.personal ? <span className="block text-ink-muted">Personal project</span> : null}
        </span>
      </div>
    </a>
  );
}
