import { PRIMARY_CTA_LABEL, WHATSAPP_URL } from "@/lib/site";

export function ContactButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-control items-center rounded-control bg-ink px-5 text-[0.9375rem] font-medium text-paper transition-colors duration-200 ease-out-soft hover:bg-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {PRIMARY_CTA_LABEL}
    </a>
  );
}
