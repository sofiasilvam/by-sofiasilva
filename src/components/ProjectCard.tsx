import Image from "next/image";
import Link from "next/link";
import { type Project, type ProjectImage, projectHref, projectNumber } from "@/lib/projects";

const ASPECT_CLASSES = {
  portrait: "aspect-[4/5]",
  featured: "aspect-[4/5] md:aspect-[4/3]",
} as const;

type ProjectCardProps = {
  project: Project;
  sizes: string;
  image?: ProjectImage;
  shape?: keyof typeof ASPECT_CLASSES;
};

function CardBody({ project, sizes, image = project.image, shape = "portrait" }: ProjectCardProps) {
  return (
    <>
      <div className={`relative ${ASPECT_CLASSES[shape]} overflow-hidden rounded-media bg-line`}>
        <Image
          src={image.src}
          alt={image.alt}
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

export function ProjectCard(props: ProjectCardProps) {
  const { project } = props;
  if (!project.gallery) {
    return (
      <div className="group block">
        <CardBody {...props} />
      </div>
    );
  }
  return (
    <Link href={projectHref(project)} className="group block">
      <CardBody {...props} />
    </Link>
  );
}
