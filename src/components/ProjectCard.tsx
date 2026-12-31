import Image from "next/image";
import Link from "next/link";
import { projectPageHref } from "@/lib/project-pages";
import type { Project, ProjectImage } from "@/lib/projects";

const ASPECT_CLASSES = {
  portrait: "aspect-[4/5]",
  featured: "aspect-[4/5] md:aspect-auto md:h-featured",
} as const;

type ProjectCardProps = {
  project: Project;
  sizes: string;
  image?: ProjectImage;
  shape?: keyof typeof ASPECT_CLASSES;
  captionInset?: boolean;
};

function CardBody({
  project,
  sizes,
  image = project.image,
  shape = "portrait",
  captionInset = false,
}: ProjectCardProps) {
  return (
    <>
      <div
        className={`relative ${ASPECT_CLASSES[shape]} overflow-hidden rounded-media bg-line`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
      <div
        className={`mt-3 font-serif leading-snug ${captionInset ? "px-gutter text-[0.9375rem] md:px-8 md:text-caption" : "text-[0.9375rem]"}`}
      >
        <span className="block">{project.name}</span>
        <span className="block text-ink-muted">{project.discipline}</span>
        <span className="block text-ink-muted">{project.credit}</span>
      </div>
    </>
  );
}

export function ProjectCard(props: ProjectCardProps) {
  const href = projectPageHref(props.project.slug);
  if (!href) {
    return (
      <div className="group block">
        <CardBody {...props} />
      </div>
    );
  }
  return (
    <Link href={href} className="group block">
      <CardBody {...props} />
    </Link>
  );
}
