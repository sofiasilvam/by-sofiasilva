import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBlock } from "@/components/ContactBlock";
import { Header } from "@/components/Header";
import { findProject, nextProjectWithPage, projectHref, projectsWithPage } from "@/lib/projects";

const FULL_WIDTH_EVERY = 3;
const GALLERY_IMAGE_WIDTH = 2000;
const GALLERY_IMAGE_HEIGHT = 1099;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectsWithPage().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  return project ? { title: `${project.name}, by.sofiasilva`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project?.gallery) notFound();
  const { gallery } = project;
  const next = nextProjectWithPage(project);

  return (
    <>
      <Header />
      <main className="pt-header">
        <section className="grid gap-8 px-gutter pt-16 pb-16 md:grid-cols-2 md:gap-gutter md:pt-24 md:pb-24">
          <h1 className="font-serif text-category">{project.name}</h1>
          <div className="flex max-w-[36rem] flex-col gap-6">
            {project.summary ? <p>{project.summary}</p> : null}
            <dl className="grid grid-cols-[7rem_1fr] gap-y-1 text-[0.9375rem]">
              <dt className="text-ink-muted">Discipline</dt>
              <dd>{project.discipline}</dd>
              <dt className="text-ink-muted">Type</dt>
              <dd>{project.credit}</dd>
              {project.team ? (
                <>
                  <dt className="text-ink-muted">Team</dt>
                  <dd>{project.team.join(", ")}</dd>
                </>
              ) : null}
            </dl>
          </div>
        </section>
        <ul className="grid gap-3 px-gutter md:grid-cols-2">
          {gallery.map((image, index) => {
            const isLastAlone = index === gallery.length - 1 && index % FULL_WIDTH_EVERY === 1;
            const isFull = index % FULL_WIDTH_EVERY === 0 || isLastAlone;
            return (
              <li key={image.src} className={isFull ? "md:col-span-2" : undefined}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={GALLERY_IMAGE_WIDTH}
                  height={GALLERY_IMAGE_HEIGHT}
                  sizes={isFull ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                  priority={index === 0}
                  className="h-auto w-full rounded-media"
                />
              </li>
            );
          })}
        </ul>
        {next ? (
          <nav aria-label="Next project" className="px-gutter pt-section">
            <Link href={projectHref(next)} className="font-serif text-category hover:text-ink-muted">
              {next.name}
            </Link>
          </nav>
        ) : null}
        <div className="mt-section">
          <ContactBlock />
        </div>
      </main>
    </>
  );
}
