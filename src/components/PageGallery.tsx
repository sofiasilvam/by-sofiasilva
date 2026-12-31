import Image from "next/image";
import { IMAGE_SIZES } from "@/lib/image-sizes";
import type { PageImage } from "@/lib/project-pages";

const FALLBACK_SIZE = [2400, 1600] as const;

type Row = readonly PageImage[];

function toRows(images: readonly PageImage[]): Row[] {
  return images.reduce<Row[]>((rows, image) => {
    const last = rows.at(-1);
    if (image.half && last?.length === 1 && last[0].half) {
      return [...rows.slice(0, -1), [last[0], image]];
    }
    return [...rows, [image]];
  }, []);
}

export function PageGallery({ images }: { images: readonly PageImage[] }) {
  return (
    <ul className="flex flex-col gap-3 px-gutter">
      {toRows(images).map((row, index) => {
        const [first] = row;
        if (row.length === 2) {
          const tall = row.some((image) => image.tall);
          const [pairWidth, pairHeight] = IMAGE_SIZES[first.src] ?? FALLBACK_SIZE;
          const aspect = tall ? "aspect-[4/5]" : "";
          const ratio = tall ? undefined : { aspectRatio: `${pairWidth} / ${pairHeight}` };
          return (
            <li key={first.src} className="grid gap-3 md:grid-cols-2">
              {row.map((image) => (
                <div key={image.src} className={`relative ${aspect} overflow-hidden rounded-media bg-line`} style={ratio}>
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
              ))}
            </li>
          );
        }
        const [width, height] = IMAGE_SIZES[first.src] ?? FALLBACK_SIZE;
        return (
          <li key={first.src} className={first.half ? "mx-auto w-full md:w-1/2" : undefined}>
            <Image
              src={first.src}
              alt={first.alt}
              width={width}
              height={height}
              priority={index === 0}
              sizes={first.half ? "(min-width: 640px) 50vw, 100vw" : "100vw"}
              className="h-auto w-full rounded-media"
            />
          </li>
        );
      })}
    </ul>
  );
}
