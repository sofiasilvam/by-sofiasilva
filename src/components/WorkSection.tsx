import { WorkSlideshow } from "@/components/WorkSlideshow";
import { WORK_SCREENS } from "@/lib/work-screens";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="flex flex-col gap-work-gap py-work-gap">
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>
      {WORK_SCREENS.map((screen) => (
        <WorkSlideshow key={screen.slug} label={screen.label} href={screen.href} slides={screen.slides} />
      ))}
    </section>
  );
}
