"use client";

import { useEffect, useRef } from "react";

type LoopingVideoProps = {
  src: string;
  poster: string;
  label: string;
};

export function LoopingVideo({ src, poster, label }: LoopingVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (reduced.matches) {
        video.pause();
      } else {
        video.play().catch(() => undefined);
      }
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      className="h-auto w-full rounded-media"
    />
  );
}
