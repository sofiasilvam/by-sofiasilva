import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WORK_ENTRIES } from "@/lib/work-index";

export function WorkGallery() {
  return (
    <ul className="grid grid-cols-1 gap-x-card-gap gap-y-10 md:grid-cols-3 md:gap-y-[4vw]">
      {WORK_ENTRIES.map((entry) => (
        <li key={entry.slug}>
          <Reveal>
            <Link href={entry.href} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-card bg-surface">
                <Image
                  src={entry.image.src}
                  alt={entry.image.alt}
                  fill
                  sizes="(min-width: 640px) 32vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-4">
                <span className="font-serif text-label leading-tight">{entry.name}</span>
                <span className="text-right text-overlay text-ink-muted">{entry.discipline}</span>
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
