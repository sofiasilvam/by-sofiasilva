import { PRIMARY_CTA_LABEL } from "@/lib/site";

export function ContactButton() {
  return (
    <span
      className="inline-flex h-control items-center rounded-pill bg-primary px-7 md:h-[2.6em] md:px-[1.3em] font-serif text-nav font-semibold text-paper leading-none"
    >
      {PRIMARY_CTA_LABEL}
    </span>
  );
}
