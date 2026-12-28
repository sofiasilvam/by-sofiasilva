import { IMAGE_SIZES } from "@/lib/image-sizes";
import { findProjectPage } from "@/lib/project-pages";
import { SECTIONS, sectionLabel } from "@/lib/sections";

export type ScreenPhoto = { src: string; alt: string; ratio: number };

export type WorkScreen = {
  slug: string;
  label: string;
  href: string;
  top: readonly ScreenPhoto[];
  sides: readonly [ScreenPhoto, ScreenPhoto];
  bottom: readonly ScreenPhoto[];
};

const ROW_COUNT = 3;
const SIDE_COUNT = 2;
const PHOTO_COUNT = ROW_COUNT * 2 + SIDE_COUNT;
const FALLBACK_RATIO = 1;

const ratioOf = (src: string) => {
  const size = IMAGE_SIZES[src];
  return size ? size[0] / size[1] : FALLBACK_RATIO;
};

const interleave = (lists: readonly (readonly { src: string; alt: string }[])[]) => {
  const longest = Math.max(...lists.map((list) => list.length));
  return Array.from({ length: longest }, (_, round) => lists.flatMap((list) => (round < list.length ? [list[round]] : []))).flat();
};

export const WORK_SCREENS: readonly WorkScreen[] = SECTIONS.map((section) => {
  const galleries = section.items.map((item) => findProjectPage(item.project.slug)?.gallery ?? [item.image]);
  const pool = interleave(galleries);
  const photos = Array.from({ length: PHOTO_COUNT }, (_, index) => {
    const image = pool[index % pool.length];
    return { src: image.src, alt: image.alt, ratio: ratioOf(image.src) };
  });
  const tallest = photos
    .map((photo, index) => ({ photo, index }))
    .toSorted((a, b) => a.photo.ratio - b.photo.ratio)
    .slice(0, SIDE_COUNT)
    .map((entry) => entry.index);
  const rest = photos.filter((_, index) => !tallest.includes(index));
  return {
    slug: section.slug,
    label: sectionLabel(section),
    href: `/work/${section.slug}`,
    top: rest.slice(0, ROW_COUNT),
    sides: [photos[tallest[0]], photos[tallest[1]]],
    bottom: rest.slice(ROW_COUNT),
  };
});
