"use client";

import { useEffect, useRef } from "react";

const IN_VIEW_THRESHOLD = 0.2;

type RevealProps = { children: React.ReactNode; className?: string };

export function Reveal({ children, className = "" }: RevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        root.dataset.in = "";
        observer.disconnect();
      },
      { threshold: IN_VIEW_THRESHOLD },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`fade-up ${className}`}>
      {children}
    </div>
  );
}
