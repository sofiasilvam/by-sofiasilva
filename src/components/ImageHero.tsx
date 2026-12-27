import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ProjectImage } from "@/lib/projects";

type ImageHeroProps = {
  image: ProjectImage;
  title: string;
  children?: ReactNode;
  backHref?: string;
  wide?: boolean;
  objectPosition?: string;
};

function BackArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-full" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </svg>
  );
}

export function ImageHero({ image, title, children, backHref, wide = false, objectPosition = "" }: ImageHeroProps) {
  const textWidth = wide ? "lg:max-w-overlay-text-wide" : "lg:max-w-overlay-text";
  return (
    <section aria-labelledby="page-title" className="font-serif">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink md:aspect-[3/2]">
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className={`object-cover ${objectPosition}`} />
        <div aria-hidden="true" className="absolute inset-0 bg-scrim" />
        {backHref ? (
          <Link
            href={backHref}
            aria-label="Back to Work"
            className="absolute left-gutter top-5 size-8 text-paper md:left-overlay-inset md:top-[3.5vw] md:size-[2.4vw] md:min-h-6 md:min-w-6"
          >
            <BackArrow />
          </Link>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 px-gutter pb-6 text-paper md:px-overlay-inset md:pb-[7%]">
          <h1 id="page-title" className="text-section italic tracking-[-0.01em]">
            {title}
          </h1>
          {children ? <div className={`mt-[3vw] hidden text-overlay lg:block ${textWidth}`}>{children}</div> : null}
        </div>
      </div>
      {children ? <div className="px-gutter pt-10 text-about-body md:px-overlay-inset lg:hidden">{children}</div> : null}
    </section>
  );
}
