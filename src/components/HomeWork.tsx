import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WorkIndex } from "@/components/WorkIndex";
import { VIEW_ALL_WORK } from "@/lib/site";

const HEADING = "Work";

export function HomeWork() {
  return (
    <section id="work" aria-labelledby="home-work-heading" className="px-gutter pb-section">
      <h2 id="home-work-heading" className="sr-only">
        {HEADING}
      </h2>
      <WorkIndex />
      <Reveal className="mt-section flex justify-center">
        <Link
          href={VIEW_ALL_WORK.href}
          className="inline-flex h-control items-center gap-3 rounded-pill bg-ink px-6 font-medium text-paper transition-colors duration-200 ease-out-soft hover:bg-primary"
        >
          <span aria-hidden="true" className="size-1.5 rounded-pill bg-paper" />
          {VIEW_ALL_WORK.label}
        </Link>
      </Reveal>
    </section>
  );
}
