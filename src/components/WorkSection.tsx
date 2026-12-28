import Image from "next/image";
import Link from "next/link";
import { WorkScreenMotion } from "@/components/WorkScreenMotion";
import { type ScreenPhoto, WORK_SCREENS } from "@/lib/work-screens";

const MIDDLE_INDEX = 1;

function Photo({ photo, href, className }: { photo: ScreenPhoto; href: string; className: string }) {
  return (
    <Link
      href={href}
      tabIndex={-1}
      aria-hidden="true"
      data-magnet=""
      className={`work-photo relative block shrink-0 ${className}`}
      style={{ "--photo-ratio": photo.ratio, aspectRatio: photo.ratio } as React.CSSProperties}
    >
      <Image src={photo.src} alt="" fill sizes="(min-width: 640px) 26vw, 46vw" className="object-cover" />
    </Link>
  );
}

function Row({ photos, href, align }: { photos: readonly ScreenPhoto[]; href: string; align: string }) {
  return (
    <div className={`flex justify-between gap-mosaic md:col-span-3 ${align}`}>
      {photos.map((photo, index) => (
        <Photo
          key={`${photo.src}-${index}`}
          photo={photo}
          href={href}
          className={`work-photo-row ${index === MIDDLE_INDEX ? "hidden md:block" : ""}`}
        />
      ))}
    </div>
  );
}

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="flex flex-col gap-work-gap py-work-gap">
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>
      {WORK_SCREENS.map((screen) => (
        <div
          key={screen.slug}
          className="work-screen grid h-svh min-h-hero-min grid-rows-[auto_1fr_auto] gap-y-work-row px-gutter md:grid-cols-[auto_1fr_auto]"
        >
          <Row photos={screen.top} href={screen.href} align="items-start" />
          <Photo photo={screen.sides[0]} href={screen.href} className="work-photo-side hidden self-center md:block" />
          <div className="flex items-center justify-center">
            <Link href={screen.href} className="font-serif text-work-title text-ink hover:underline hover:underline-offset-8">
              {screen.label}
            </Link>
          </div>
          <Photo photo={screen.sides[1]} href={screen.href} className="work-photo-side hidden self-center md:block" />
          <Row photos={screen.bottom} href={screen.href} align="items-end" />
        </div>
      ))}
      <WorkScreenMotion />
    </section>
  );
}
