import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ImageHero } from "@/components/ImageHero";
import { SectionItemScale } from "@/components/SectionItemScale";
import { projectPageHref } from "@/lib/project-pages";
import { SECTIONS, findSection, nextSection, sectionLabel } from "@/lib/sections";
import { WORDMARK_TEXT } from "@/lib/site";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return SECTIONS.map((section) => ({ category: section.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const section = findSection((await params).category);
  return { title: section ? `${section.title}, ${WORDMARK_TEXT}` : WORDMARK_TEXT };
}

export default async function SectionPage({ params }: PageProps) {
  const section = findSection((await params).category);
  if (!section) notFound();
  const next = nextSection(section.slug);

  return (
    <>
      <Header />
      <main className="pt-header-stacked pb-section md:pt-header-lg">
        <ImageHero image={section.hero} title={section.title} backHref="/#work" objectPosition={section.heroPosition}>
          <p>{section.intro}</p>
        </ImageHero>
        <section aria-label={`${section.category} projects`}>
          <ul className="mt-12 flex flex-col items-center gap-12 px-gutter md:mt-[5vw] md:gap-[2vw] md:px-0">
            {section.items.map(({ project, image }) => (
              <li key={project.slug} className="w-full md:w-section-item">
                <Link href={projectPageHref(project.slug) ?? `/work/${section.slug}`} className="section-item-media group block">
                  <div className="relative aspect-[3/2] overflow-hidden bg-line">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 640px) 52vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-3 font-serif text-[0.9375rem] leading-snug md:mt-[0.8vw] md:text-caption">
                    <span className="block">{project.name}</span>
                    <span className="block text-ink-muted">{project.discipline}</span>
                    <span className="block text-ink-muted">{project.credit}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <SectionItemScale />
        </section>
        {next ? (
          <nav aria-label="Next section" className="px-gutter pt-section md:px-overlay-inset">
            <Link
              href={`/work/${next.slug}`}
              className="font-serif text-category transition-colors duration-200 ease-out-soft hover:text-ink-muted"
            >
              Go to “{sectionLabel(next)}” <span aria-hidden="true">→</span>
            </Link>
          </nav>
        ) : null}
      </main>
    </>
  );
}
