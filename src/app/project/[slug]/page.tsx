import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBlock } from "@/components/ContactBlock";
import { Header } from "@/components/Header";
import { PageGallery } from "@/components/PageGallery";
import { PROJECT_PAGES, findProjectPage, nextProjectPage } from "@/lib/project-pages";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECT_PAGES.map((page) => ({ slug: page.project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const page = findProjectPage((await params).slug);
  return page ? { title: `${page.project.name}, by.sofiasilva`, description: page.summary } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const page = findProjectPage(slug);
  if (!page) notFound();
  const { project, summary, gallery, section } = page;
  const next = nextProjectPage(slug);

  return (
    <>
      <Header contactHref="#contact" />
      <main className="pt-header-stacked md:pt-header-lg">
        <section className="px-gutter pt-10 pb-16 md:pt-16 md:pb-24">
          {section ? (
            <Link
              href={`/work/${section.slug}`}
              className="font-serif text-[1rem] italic text-ink-muted transition-colors duration-200 ease-out-soft hover:text-ink"
            >
              <span aria-hidden="true">← </span>
              {section.title}
            </Link>
          ) : null}
          <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-gutter">
            <h1 className="font-serif text-category">{project.name}</h1>
            <div className="flex max-w-[36rem] flex-col gap-6">
              {summary ? <p>{summary}</p> : null}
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
                {project.team ? (
                  <>
                    <dt className="text-ink-muted">Team</dt>
                    <dd>{project.team.join(", ")}</dd>
                  </>
                ) : null}
              </dl>
            </div>
          </div>
        </section>
        <PageGallery images={gallery} />
        {next && next.project.slug !== slug ? (
          <nav aria-label="Next project" className="px-gutter pt-section">
            <Link href={`/project/${next.project.slug}`} className="group inline-flex flex-col gap-2">
              <span className="text-[0.9375rem] text-ink-muted">Next project</span>
              <span className="font-serif text-category transition-colors duration-200 ease-out-soft group-hover:text-ink-muted">
                {next.project.name}
              </span>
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
