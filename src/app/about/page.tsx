import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ImageHero } from "@/components/ImageHero";
import { ABOUT_BLOCKS, ABOUT_PARAGRAPHS, ABOUT_PHOTO, type AboutBlock } from "@/lib/about";

export const metadata: Metadata = {
  title: "About me, by.sofiasilva",
};

function BlockBody({ block }: { block: AboutBlock }) {
  if (block.kind === "list") {
    return (
      <ul className="list-disc pl-[1.1em]">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="flex flex-col gap-[1.6em]">
      {block.entries.map((entry) => (
        <div key={entry.dates}>
          <p className="text-[0.75em]">{entry.dates}</p>
          {entry.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {entry.bullets ? (
            <ul className="list-disc pl-[1.1em]">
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

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-header-stacked pb-section md:pt-header-lg">
        <ImageHero image={ABOUT_PHOTO} title="about me" objectPosition="object-[78%_50%] md:object-center" wide>
          <div className="flex flex-col">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </ImageHero>
        <section aria-label="Background" className="font-serif">
          <div className="px-gutter md:px-about-inset">
            <div className="mt-16 grid gap-x-gutter gap-y-12 md:mt-[7vw] md:grid-cols-3 md:gap-y-[6vw]">
              {ABOUT_BLOCKS.map((block) => (
                <div key={block.title}>
                  <h2 className="text-about-heading font-semibold uppercase">{block.title}</h2>
                  <div className="mt-[1.2em] text-about-item">
                    <BlockBody block={block} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
