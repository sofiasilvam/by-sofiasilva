import { WorkCardItem } from "@/components/WorkCardItem";
import { WorkTitle } from "@/components/WorkTitle";
import { WORK_TITLE } from "@/lib/site";
import { WORK_CARDS } from "@/lib/work-screens";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="px-gutter py-section">
      <WorkTitle id="work-heading" lead={WORK_TITLE.lead} words={WORK_TITLE.words} />
      <ul className="mt-[7svh] flex flex-wrap justify-center gap-x-card-gap gap-y-[6svh]">
        {WORK_CARDS.map((card, index) => (
          <WorkCardItem key={card.slug} card={card} order={index} />
        ))}
      </ul>
    </section>
  );
}
