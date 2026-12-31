import Image from "next/image";
import { LoopingVideo } from "@/components/LoopingVideo";
import type { GalleryItem } from "@/lib/projects";

const FULL_WIDTH_EVERY = 3;
const LANDSCAPE_WIDTH = 2000;
const LANDSCAPE_HEIGHT = 1099;
const PORTRAIT_WIDTH = 720;
const PORTRAIT_HEIGHT = 900;
const PHOTO_LONG_SIDE = 2400;
const PHOTO_SHORT_SIDE = 1600;

type ProjectGalleryProps = {
  items: readonly GalleryItem[];
  layout: "landscape" | "portrait" | "series";
};

function GalleryMedia({
  item,
  sizes,
  width,
  height,
  priority,
}: {
  item: GalleryItem;
  sizes: string;
  width: number;
  height: number;
  priority: boolean;
}) {
  if (item.video) {
    return <LoopingVideo src={item.video} poster={item.src} label={item.alt} />;
  }
  return (
    <Image
      src={item.src}
      alt={item.alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className="h-auto w-full rounded-media"
    />
  );
}

export function ProjectGallery({ items, layout }: ProjectGalleryProps) {
  if (layout === "series") {
    return (
      <ul className="flex flex-col items-center gap-3 px-gutter">
        {items.map((item, index) => (
          <li
            key={item.src}
            className={item.portrait ? "w-full md:w-1/2" : "w-full"}
          >
            <GalleryMedia
              item={item}
              sizes={item.portrait ? "(min-width: 768px) 50vw, 100vw" : "100vw"}
              width={item.portrait ? PHOTO_SHORT_SIDE : PHOTO_LONG_SIDE}
              height={item.portrait ? PHOTO_LONG_SIDE : PHOTO_SHORT_SIDE}
              priority={index === 0}
            />
          </li>
        ))}
      </ul>
    );
  }

  if (layout === "portrait") {
    return (
      <ul className="flex flex-wrap justify-center gap-3 px-gutter">
        {items.map((item, index) => (
          <li key={item.src} className="w-full md:w-[calc((100%-1.5rem)/3)]">
            <GalleryMedia
              item={item}
              sizes="(min-width: 768px) 33vw, 100vw"
              width={PORTRAIT_WIDTH}
              height={PORTRAIT_HEIGHT}
              priority={index === 0}
            />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid gap-3 px-gutter md:grid-cols-2">
      {items.map((item, index) => {
        const isLastAlone =
          index === items.length - 1 && index % FULL_WIDTH_EVERY === 1;
        const isFull = index % FULL_WIDTH_EVERY === 0 || isLastAlone;
        return (
          <li key={item.src} className={isFull ? "md:col-span-2" : undefined}>
            <GalleryMedia
              item={item}
              sizes={isFull ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
              width={LANDSCAPE_WIDTH}
              height={LANDSCAPE_HEIGHT}
              priority={index === 0}
            />
          </li>
        );
      })}
    </ul>
  );
}
