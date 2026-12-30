import { IMAGE_SIZES } from "@/lib/image-sizes";
import { PROJECT_PAGES, findProjectPage } from "@/lib/project-pages";
import { SECTIONS } from "@/lib/sections";
import { LATEST_PROJECT_SLUGS } from "@/lib/site";

export type HomePhoto = { src: string; alt: string };

export const HERO_PHOTO: HomePhoto = {
  src: "/home/hero-caliz.jpg",
  alt: "Two Cáliz del Sol bottles with the illustrated labels in blue and purple",
};

const GRID_PROJECTS = ["xicama", "activit", "fixit", "esse-studio", "haagen-dazs", "meditar", "bento-ya", "faking-a-photographer"];
const WIDE_MIN_RATIO = 1.3;
const WIDE_MAX_RATIO = 2;
const TALL_MAX_RATIO = 0.85;

const ratioOf = (src: string) => {
  const size = IMAGE_SIZES[src];
  return size ? size[0] / size[1] : undefined;
};

const isWide = (photo: HomePhoto) => {
  const ratio = ratioOf(photo.src);
  return ratio !== undefined && ratio >= WIDE_MIN_RATIO && ratio <= WIDE_MAX_RATIO;
};

const isTall = (photo: HomePhoto) => {
  const ratio = ratioOf(photo.src);
  return ratio !== undefined && ratio <= TALL_MAX_RATIO;
};

export const HERO_GRID: readonly HomePhoto[] = GRID_PROJECTS.flatMap((slug) => {
  const gallery = findProjectPage(slug)?.gallery ?? [];
  const photo = gallery.find(isWide) ?? gallery[0];
  return photo ? [{ src: photo.src, alt: "" }] : [];
});

const coverOf = (slug: string) => SECTIONS.flatMap((section) => section.items).find((item) => item.project.slug === slug)?.image;

export type LatestProject = { slug: string; name: string; discipline: string; href: string; wide: HomePhoto; tall: HomePhoto };

export const LATEST_PROJECTS: readonly LatestProject[] = LATEST_PROJECT_SLUGS.flatMap((slug) => {
  const page = PROJECT_PAGES.find((item) => item.project.slug === slug);
  if (!page) return [];
  const cover = coverOf(slug);
  const photos = [...(cover ? [cover] : []), ...page.gallery];
  const wide = photos.find(isWide) ?? photos[0];
  const tall = photos.find(isTall) ?? wide;
  return [{ slug, name: page.project.name, discipline: page.project.discipline, href: `/project/${slug}`, wide, tall }];
});
