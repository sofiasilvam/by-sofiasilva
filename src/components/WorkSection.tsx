import { CategoryCarousel } from "@/components/CategoryCarousel";
import { WorkByCategory } from "@/components/WorkByCategory";
import { CATEGORIES_WITH_PROJECTS } from "@/lib/projects";

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-section xl:px-gutter"
    >
      <h2 id="work-heading" className="sr-only">
        Work
      </h2>
      <div className="flex flex-col gap-24 xl:hidden">
        {CATEGORIES_WITH_PROJECTS.map((category) => (
          <section key={category} aria-label={category}>
            <h3 className="sticky top-0 z-10 bg-paper px-gutter pt-6 pb-8 font-serif text-category tracking-[-0.01em]">
              {category}
            </h3>
            <CategoryCarousel category={category} />
          </section>
        ))}
      </div>
      <div className="hidden xl:block">
        <WorkByCategory />
      </div>
    </section>
  );
}
