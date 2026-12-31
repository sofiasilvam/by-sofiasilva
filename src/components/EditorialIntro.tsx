import Image from "next/image";
import type { Project, ProjectImage } from "@/lib/projects";

type EditorialIntroProps = {
  project: Project;
  images: { large: ProjectImage; small: ProjectImage };
};

export function EditorialIntro({ project, images }: EditorialIntroProps) {
  return (
    <section className="grid grid-cols-2 gap-x-3 gap-y-10 px-gutter pt-12 pb-16 md:grid-cols-12 md:gap-x-gutter md:pt-16 md:pb-24">
      <dl className="col-span-2 text-[0.8125rem] leading-snug md:col-span-3 md:row-start-1">
        <dt className="sr-only">Type</dt>
        <dd>{project.credit}</dd>
        {project.client ? (
          <>
            <dt className="sr-only">For</dt>
            <dd className="text-ink-muted">{project.client}</dd>
          </>
        ) : null}
      </dl>
      <h1 className="col-span-2 leading-none md:col-span-8 md:col-start-5 md:row-start-1 md:text-right">
        <span className="block font-serif text-category">{project.name}</span>
        <span className="block text-category font-medium tracking-[-0.02em]">
          {project.discipline}
        </span>
      </h1>
      <div className="relative col-span-2 aspect-[2/3] overflow-hidden rounded-media bg-line md:col-span-5 md:row-span-2 md:row-start-2">
        <Image
          src={images.large.src}
          alt={images.large.alt}
          fill
          priority
          sizes="(min-width: 768px) 42vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="relative aspect-[3/4] overflow-hidden rounded-media bg-line md:col-span-2 md:col-start-6 md:row-start-2 md:self-start">
        <Image
          src={images.small.src}
          alt={images.small.alt}
          fill
          sizes="(min-width: 768px) 16vw, 50vw"
          className="object-cover"
        />
      </div>
      {project.summary ? (
        <p className="col-span-2 max-w-[34rem] text-lead md:col-span-6 md:col-start-6 md:row-start-3 md:self-end">
          {project.summary}
        </p>
      ) : null}
    </section>
  );
}
