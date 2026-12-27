import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ImageHero } from "@/components/ImageHero";
import { ABOUT_BLOCKS, ABOUT_PARAGRAPHS, ABOUT_PHOTO, ABOUT_TITLE, type AboutBlock } from "@/lib/about";
import { WORDMARK_TEXT } from "@/lib/site";

export const metadata: Metadata = {
  title: `About me, ${WORDMARK_TEXT}`,
};

const BLOCKS_PER_ROW = 3;

function BlockBody({ block }: { block: AboutBlock }) {
  if (block.kind === "list") {
    return (
      <ul className={block.columns ? "columns-2 gap-x-[1.5em]" : ""}>
        {block.items.map((item) => (
          <li key={item} className="break-inside-avoid">{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="flex flex-col gap-[1.4em]">
      {block.entries.map((entry) => (
        <div key={entry.dates}>
          <p className="text-ink-muted">{entry.dates}</p>
          {entry.titles.map((line) => (
            <p key={line} className="font-semibold">
              {line}
            </p>
          ))}
          {entry.details?.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {entry.bullets ? (
            <ul className="mt-[0.5em] list-disc pl-[1.1em]">
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function BlockRow({ blocks, first }: { blocks: readonly AboutBlock[]; first: boolean }) {
  return (
    <div className={`grid md:grid-cols-3 ${first ? "" : "md:border-t md:border-line"}`}>
      {blocks.map((block, index) => (
        <div
          key={block.title}
          className={`border-t border-line py-10 md:border-t-0 md:py-[3.2vw] ${
            index === 0 ? "md:pr-[3vw]" : "md:border-l md:border-line md:px-[3vw]"
          }`}
        >
          <h2 className="text-about-body font-semibold uppercase">{block.title}</h2>
          <div className="mt-[1.1em] text-about-item">
            <BlockBody block={block} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AboutPage() {
  const rows = Array.from({ length: Math.ceil(ABOUT_BLOCKS.length / BLOCKS_PER_ROW) }, (_, index) =>
    ABOUT_BLOCKS.slice(index * BLOCKS_PER_ROW, (index + 1) * BLOCKS_PER_ROW),
  );
  return (
    <>
      <Header />
      <main className="pt-header-stacked pb-section font-serif md:pt-header-lg">
        <ImageHero image={ABOUT_PHOTO} title="about me" objectPosition="object-[50%_50%] md:object-[50%_45%]" mobileAspect="aspect-[5/4]" />
        <div className="px-gutter md:px-about-inset">
          <section aria-labelledby="intro-title" className="pt-14 md:pt-[5vw]">
            <h2 id="intro-title" className="text-about">
              {ABOUT_TITLE}
            </h2>
            <div className="mt-[1.4em] flex max-w-[44em] flex-col gap-[1em] text-about-body">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </section>
          <section aria-label="Background" className="mt-14 md:mt-[5vw]">
            {rows.map((blocks, index) => (
              <BlockRow key={blocks[0].title} blocks={blocks} first={index === 0} />
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
