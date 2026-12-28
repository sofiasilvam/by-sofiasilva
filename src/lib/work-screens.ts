import { IMAGE_SIZES } from "@/lib/image-sizes";
import { findProjectPage } from "@/lib/project-pages";
import { SECTIONS, sectionLabel } from "@/lib/sections";

export type ScreenPhoto = { src: string; alt: string; ratio: number };

export type WorkScreen = { slug: string; label: string; href: string; photos: readonly ScreenPhoto[] };

export type PhotoSlot = { left: number; top: number; width: number };

export const DESKTOP_SLOTS: readonly PhotoSlot[] = [
  { left: -3, top: 2, width: 17 },
  { left: 21, top: -10, width: 15 },
  { left: 43, top: 2, width: 13 },
  { left: 64, top: -8, width: 15 },
  { left: 86, top: 6, width: 16 },
  { left: 83, top: 54, width: 14 },
  { left: 62, top: 70, width: 16 },
  { left: 39, top: 74, width: 14 },
  { left: 15, top: 68, width: 16 },
  { left: -5, top: 52, width: 14 },
];

export const MOBILE_SLOTS: readonly PhotoSlot[] = [
  { left: -8, top: -2, width: 40 },
  { left: 58, top: -4, width: 44 },
  { left: -12, top: 31, width: 28 },
  { left: 80, top: 54, width: 30 },
  { left: 4, top: 73, width: 42 },
  { left: 56, top: 77, width: 42 },
];

const PHOTO_COUNT = Math.max(DESKTOP_SLOTS.length, MOBILE_SLOTS.length);
const MIN_RATIO = 0.75;
const MAX_RATIO = 1.25;
const FALLBACK_RATIO = 1;

const ratioOf = (src: string) => {
  const size = IMAGE_SIZES[src];
  const ratio = size ? size[0] / size[1] : FALLBACK_RATIO;
  return Math.min(MAX_RATIO, Math.max(MIN_RATIO, ratio));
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
  return { slug: section.slug, label: sectionLabel(section), href: `/work/${section.slug}`, photos };
});
