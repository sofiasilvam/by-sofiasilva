import Image from "next/image";
import Link from "next/link";
import { type Project, projectHref, projectNumber } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  sizes: string;
};

function CardBody({ project, sizes }: ProjectCardProps) {
  return (
    <>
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
          <span className="block text-ink-muted">{project.credit}</span>
        </span>
      </div>
    </>
  );
}

export function ProjectCard({ project, sizes }: ProjectCardProps) {
  if (!project.gallery) {
    return (
      <div className="group block">
        <CardBody project={project} sizes={sizes} />
      </div>
    );
  }
  return (
    <Link href={projectHref(project)} className="group block">
      <CardBody project={project} sizes={sizes} />
    </Link>
  );
}
