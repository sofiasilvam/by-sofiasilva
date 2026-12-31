import { IMAGE_SIZES } from "@/lib/image-sizes";
import { PROJECT_PAGES } from "@/lib/project-pages";

export type MosaicImage = { src: string; ratio: number };

const ROW_COUNT = 3;
const PER_ROW = 10;
const MIN_RATIO = 0.75;
const MAX_RATIO = 1.9;
const FALLBACK_RATIO = 1.5;

const clampRatio = (src: string) => {
  const size = IMAGE_SIZES[src];
  const ratio = size ? size[0] / size[1] : FALLBACK_RATIO;
  return Math.min(MAX_RATIO, Math.max(MIN_RATIO, ratio));
};

const galleries = PROJECT_PAGES.map((page) => page.gallery.map((image) => image.src));
const longest = Math.max(...galleries.map((gallery) => gallery.length));

const dealt = Array.from({ length: longest }, (_, round) =>
  galleries.flatMap((gallery) => (round < gallery.length ? [gallery[round]] : [])),
).flat();

export const MOSAIC_ROWS: readonly (readonly MosaicImage[])[] = Array.from({ length: ROW_COUNT }, (_, row) =>
  Array.from({ length: PER_ROW }, (_, index) => {
    const src = dealt[(index * ROW_COUNT + row) % dealt.length];
    return { src, ratio: clampRatio(src) };
  }),
);
