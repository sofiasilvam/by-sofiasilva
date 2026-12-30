import { projectPageHref } from "@/lib/project-pages";
import { SECTIONS, sectionLabel } from "@/lib/sections";

export type WorkFilter = { slug: string; label: string };

export type WorkEntry = {
  slug: string;
  name: string;
  discipline: string;
  href: string;
  image: { src: string; alt: string };
  sections: readonly string[];
};

export const ALL_FILTER: WorkFilter = { slug: "all", label: "All" };

export const WORK_FILTERS: readonly WorkFilter[] = [
  ALL_FILTER,
  ...SECTIONS.map((section) => ({ slug: section.slug, label: sectionLabel(section) })),
];

export const WORK_ENTRIES: readonly WorkEntry[] = SECTIONS.flatMap((section) =>
  section.items.map((item) => ({ section: section.slug, item })),
).reduce<WorkEntry[]>((entries, { section, item }) => {
  const existing = entries.find((entry) => entry.slug === item.project.slug);
  if (existing) {
    return entries.map((entry) => (entry === existing ? { ...entry, sections: [...entry.sections, section] } : entry));
  }
  const href = projectPageHref(item.project.slug) ?? `/work/${section}`;
  return [
    ...entries,
    {
      slug: item.project.slug,
      name: item.project.name,
      discipline: item.project.discipline,
      href,
      image: item.image,
      sections: [section],
    },
  ];
}, []);
