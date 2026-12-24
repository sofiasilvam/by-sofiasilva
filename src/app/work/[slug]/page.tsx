import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBlock } from "@/components/ContactBlock";
import { EditorialIntro } from "@/components/EditorialIntro";
import { Header } from "@/components/Header";
import { ProjectGallery } from "@/components/ProjectGallery";
import {
  findProject,
  nextProjectWithPage,
  projectHref,
  projectsWithPage,
} from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectsWithPage().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  return project
    ? { title: `${project.name}, by.sofiasilva`, description: project.summary }
    : {};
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
        {project.editorialIntro ? (
          <EditorialIntro project={project} images={project.editorialIntro} />
        ) : (
          <section className="grid gap-8 px-gutter pt-16 pb-16 md:grid-cols-2 md:gap-gutter md:pt-24 md:pb-24">
            <h1 className="font-serif text-category">{project.name}</h1>
            <div className="flex max-w-[36rem] flex-col gap-6">
              {project.summary ? <p>{project.summary}</p> : null}
              <dl className="grid grid-cols-[9.5rem_1fr] gap-y-1 text-[0.9375rem]">
                <dt className="text-ink-muted">Discipline</dt>
                <dd>{project.discipline}</dd>
                <dt className="text-ink-muted">Type</dt>
                <dd>{project.credit}</dd>
                {project.client ? (
                  <>
                    <dt className="text-ink-muted">For</dt>
                    <dd>{project.client}</dd>
                  </>
                ) : null}
                {project.creativeDirection ? (
                  <>
                    <dt className="text-ink-muted">Creative direction</dt>
                    <dd>{project.creativeDirection}</dd>
                  </>
                ) : null}
                {project.team ? (
                  <>
                    <dt className="text-ink-muted">Team</dt>
                    <dd>{project.team.join(", ")}</dd>
                  </>
                ) : null}
              </dl>
            </div>
          </section>
        )}
        <ProjectGallery
          items={gallery}
          layout={project.galleryLayout ?? "landscape"}
        />
        {next ? (
          <nav aria-label="Next project" className="px-gutter pt-section">
            <Link
              href={projectHref(next)}
              className="font-serif text-category hover:text-ink-muted"
            >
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
