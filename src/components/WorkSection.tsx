import Image from "next/image";
import Link from "next/link";
import { WorkScreenMotion } from "@/components/WorkScreenMotion";
import { DESKTOP_SLOTS, MOBILE_SLOTS, type PhotoSlot, WORK_SCREENS } from "@/lib/work-screens";

const slotStyle = (slot: PhotoSlot, ratio: number) => ({
  left: `${slot.left}%`,
  top: `${slot.top}%`,
  width: `${slot.width}%`,
  aspectRatio: ratio,
});

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>
      {WORK_SCREENS.map((screen) => (
        <div key={screen.slug} className="work-screen relative h-svh min-h-hero-min overflow-hidden">
          {screen.photos.map((photo, index) => (
            <div key={`${photo.src}-${index}`}>
              {[
                { slot: DESKTOP_SLOTS[index], visibility: "hidden md:block" },
                { slot: MOBILE_SLOTS[index], visibility: "md:hidden" },
              ].map(({ slot, visibility }) =>
                slot ? (
                  <Link
                    key={visibility}
                    href={screen.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    data-magnet=""
                    className={`absolute ${visibility}`}
                    style={slotStyle(slot, photo.ratio)}
                  >
                    <Image src={photo.src} alt="" fill sizes="(min-width: 640px) 16vw, 46vw" className="object-cover" />
                  </Link>
                ) : null,
              )}
            </div>
          ))}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-gutter">
            <Link
              href={screen.href}
              className="pointer-events-auto font-serif text-work-title text-ink hover:underline hover:underline-offset-8"
            >
              {screen.label}
            </Link>
          </div>
        </div>
      ))}
      <WorkScreenMotion />
    </section>
  );
}
