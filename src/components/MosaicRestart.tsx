"use client";

import { useEffect } from "react";

const TRACK_SELECTOR = ".mosaic-track";

function restartTracks() {
  document.querySelectorAll<HTMLElement>(TRACK_SELECTOR).forEach((track) => {
    track.style.animationName = "none";
    void track.offsetWidth;
    track.style.animationName = "";
    track.getAnimations().forEach((animation) => animation.play());
  });
}

export function MosaicRestart() {
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") restartTracks();
    };
    restartTracks();
    window.addEventListener("pageshow", restartTracks);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("pageshow", restartTracks);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return null;
}
