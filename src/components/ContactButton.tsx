import { PRIMARY_CTA_LABEL, WHATSAPP_URL } from "@/lib/site";

export function ContactButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-control items-center rounded-pill bg-primary px-7 md:h-[2.6em] md:px-[1.3em] font-serif text-nav font-semibold text-paper transition-colors duration-200 ease-out-soft hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {PRIMARY_CTA_LABEL}
    </a>
  );
}
