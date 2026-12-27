import { WorkByCategory } from "@/components/WorkByCategory";

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-section md:flex md:min-h-[100svh] md:flex-col md:justify-center md:py-[8svh]"
    >
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>
      <WorkByCategory />
    </section>
  );
}
