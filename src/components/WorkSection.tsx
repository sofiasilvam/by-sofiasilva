import { WorkByCategory } from "@/components/WorkByCategory";

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-section lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-[8svh]"
    >
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>
      <WorkByCategory />
    </section>
  );
}
