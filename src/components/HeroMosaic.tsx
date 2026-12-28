import Image from "next/image";
import type { CSSProperties } from "react";
import { MosaicRestart } from "@/components/MosaicRestart";
import { MOSAIC_ROWS, type MosaicImage } from "@/lib/mosaic";

const ROW_DURATIONS_S = [160, 210, 145] as const;
const REVERSED_ROW = 1;

function Strip({ images, copy }: { images: readonly MosaicImage[]; copy: number }) {
  return images.map((image, index) => (
    <div key={`${copy}-${index}`} className="relative h-full shrink-0 overflow-hidden rounded-card" style={{ aspectRatio: image.ratio }}>
      <Image src={image.src} alt="" fill loading="eager" sizes="(min-width: 640px) 32vw, 70vw" className="object-cover" />
    </div>
  ));
}

export function HeroMosaic() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid grid-rows-[27fr_41fr_32fr] gap-mosaic">
      {MOSAIC_ROWS.map((images, row) => (
        <div key={row} className="min-h-0 overflow-hidden">
          <div
            className={`mosaic-track flex h-full w-max gap-mosaic ${row === REVERSED_ROW ? "mosaic-track-reverse" : ""}`}
            style={{ "--drift-duration": `${ROW_DURATIONS_S[row]}s` } as CSSProperties}
          >
            <Strip images={images} copy={0} />
            <Strip images={images} copy={1} />
          </div>
        </div>
      ))}
      <MosaicRestart />
    </div>
  );
}
