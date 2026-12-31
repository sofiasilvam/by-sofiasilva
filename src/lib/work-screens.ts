import { IMAGE_SIZES } from "@/lib/image-sizes";
import { findProjectPage } from "@/lib/project-pages";
import { SECTIONS, sectionLabel } from "@/lib/sections";

export type CardPhoto = { src: string; alt: string; position?: string };

export type WorkCard = {
  slug: string;
  label: string;
  href: string;
  cover: CardPhoto;
  previews: readonly CardPhoto[];
  projects: readonly string[];
};

const MAX_PREVIEWS = 12;
const COVER_MAX_RATIO = 0.85;
const FALLBACK_RATIO = 1;

const ratioOf = (src: string) => {
  const size = IMAGE_SIZES[src];
  return size ? size[0] / size[1] : FALLBACK_RATIO;
};

const interleave = (lists: readonly (readonly CardPhoto[])[]) => {
  const longest = Math.max(...lists.map((list) => list.length));
  return Array.from({ length: longest }, (_, round) => lists.flatMap((list) => (round < list.length ? [list[round]] : []))).flat();
};

const COVER_OVERRIDES: Readonly<Record<string, CardPhoto>> = {
  packaging: {
    src: "/work/sections/packaging-cover.jpg",
    alt: "Three Cáliz del Sol bottles, rosé, white and red, with the illustrated labels",
  },
  photography: {
    src: "/work/sections/photography-cover.jpg",
    alt: "Passengers in front of the two oval windows of a boat cabin at sunset",
    position: "object-[50%_100%]",
  },
};

const usedCovers = new Set<string>();

export const WORK_CARDS: readonly WorkCard[] = SECTIONS.map((section) => {
  const galleries = section.items.map(({ project, image }) => [
    image,
    ...(findProjectPage(project.slug)?.gallery ?? []).filter((photo) => photo.src !== image.src),
  ]);
  const pool = interleave(galleries);
  const tall = pool.filter((photo) => ratioOf(photo.src) <= COVER_MAX_RATIO);
  const cover =
    COVER_OVERRIDES[section.slug] ?? tall.find((photo) => !usedCovers.has(photo.src)) ?? tall[0] ?? section.hero;
  usedCovers.add(cover.src);
  return {
    slug: section.slug,
    label: sectionLabel(section),
    href: `/work/${section.slug}`,
    cover,
    previews: pool.filter((photo) => photo.src !== cover.src).slice(0, MAX_PREVIEWS),
    projects: section.items.map((item) => item.project.name),
  };
});
