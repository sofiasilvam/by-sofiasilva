import { PRIMARY_CTA_LABEL } from "@/lib/site";

const CLASSES =
  "inline-flex h-control items-center rounded-pill bg-primary px-7 md:h-[2.6em] md:px-[1.3em] font-serif text-nav font-semibold text-paper leading-none";

type ContactButtonProps = { href?: string; external?: boolean };

export function ContactButton({ href, external = false }: ContactButtonProps) {
  if (!href) return <span className={CLASSES}>{PRIMARY_CTA_LABEL}</span>;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${CLASSES} transition-colors duration-200 ease-out-soft hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
    >
      {PRIMARY_CTA_LABEL}
    </a>
  );
}
