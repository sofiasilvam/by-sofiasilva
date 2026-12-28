import { IMAGE_SIZES } from "@/lib/image-sizes";
import { findProjectPage, projectPageHref } from "@/lib/project-pages";
import { SECTIONS, sectionLabel } from "@/lib/sections";

export type SlidePhoto = { src: string; alt: string };

export type WorkSlide = {
  name: string;
  href: string;
  tags: readonly string[];
  wide: SlidePhoto;
  tall?: SlidePhoto;
};

export type WorkScreen = { slug: string; label: string; href: string; slides: readonly WorkSlide[] };

const WIDE_MIN_RATIO = 1.3;
const WIDE_MAX_RATIO = 2;
const TALL_MAX_RATIO = 0.85;

const ratioOf = (src: string) => {
  const size = IMAGE_SIZES[src];
  return size ? size[0] / size[1] : undefined;
};

const isWide = (photo: SlidePhoto) => {
  const ratio = ratioOf(photo.src);
  return ratio !== undefined && ratio >= WIDE_MIN_RATIO && ratio <= WIDE_MAX_RATIO;
};

const isTall = (photo: SlidePhoto) => {
  const ratio = ratioOf(photo.src);
  return ratio !== undefined && ratio <= TALL_MAX_RATIO;
};

const usedTall = new Set<string>();

export const WORK_SCREENS: readonly WorkScreen[] = SECTIONS.map((section) => {
  const href = `/work/${section.slug}`;
  const slides = section.items.map(({ project, image }) => {
    const photos = [image, ...(findProjectPage(project.slug)?.gallery ?? [])];
    const wide = photos.find(isWide) ?? image;
    const tall = photos.find((photo) => isTall(photo) && !usedTall.has(photo.src)) ?? photos.find(isTall);
    if (tall) usedTall.add(tall.src);
    const tags = [project.discipline, project.credit, ...(project.client ? [`For ${project.client}`] : [])];
    return { name: project.name, href: projectPageHref(project.slug) ?? href, tags, wide, tall };
  });
  return { slug: section.slug, label: sectionLabel(section), href, slides };
});
