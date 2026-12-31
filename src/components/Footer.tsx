import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { SECTIONS, sectionLabel } from "@/lib/sections";
import { EMAIL, NAV_LINKS, SOCIAL_LINKS, WHATSAPP_DISPLAY, WHATSAPP_URL, WORDMARK_TEXT } from "@/lib/site";

const COPYRIGHT_YEAR = 2026;
const FOOTER_PHOTO = "/footer/boat-windows.jpg";

const LINK_CLASSES =
  "underline underline-offset-4 decoration-paper/40 transition-colors duration-200 ease-out-soft hover:decoration-paper";

function SocialIcon({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="relative isolate overflow-hidden px-gutter pt-16 pb-10 text-paper md:flex md:min-h-svh md:flex-col md:justify-between md:pt-[4vw] md:pb-[2.5vw]">
      <Image src={FOOTER_PHOTO} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim-strong" />
      <Link href="/" aria-label={`${WORDMARK_TEXT}, home`} className="block">
        <Wordmark className="footer-wordmark block whitespace-nowrap" />
      </Link>
      <div>
      <div className="mt-12 grid grid-cols-2 gap-x-gutter gap-y-12 border-t border-line-inverse pt-8 md:mt-0 md:grid-cols-[1.6fr_1fr_1fr_auto]">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <a href={`mailto:${EMAIL}`} className={`w-fit text-[0.9375rem] ${LINK_CLASSES}`}>
            {EMAIL}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`w-fit text-[0.9375rem] ${LINK_CLASSES}`}>
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
        <nav aria-labelledby="footer-menu" className="flex flex-col gap-4 text-[0.9375rem]">
          <h2 id="footer-menu" className="text-paper/70">
            Menu
          </h2>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={LINK_CLASSES}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-work" className="flex flex-col gap-4 text-[0.9375rem]">
          <h2 id="footer-work" className="text-paper/70">
            Work
          </h2>
          <ul className="flex flex-col gap-2">
            {SECTIONS.map((section) => (
              <li key={section.slug}>
                <Link href={`/work/${section.slug}`} className={LINK_CLASSES}>
                  {sectionLabel(section)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="col-span-2 flex gap-3 md:col-span-1" aria-label="Social media">
          {SOCIAL_LINKS.map(({ label, href }) => {
            const classes =
              "inline-flex size-11 items-center justify-center rounded-pill border border-paper/60 transition-colors duration-200 ease-out-soft";
            return (
              <li key={label}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${classes} hover:bg-paper hover:text-primary`}>
                    <SocialIcon label={label} />
                  </a>
                ) : (
                  <span role="img" aria-label={label} className={classes}>
                    <SocialIcon label={label} />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-14 border-t border-line-inverse pt-6 text-[0.875rem] text-paper/70 md:mt-[4vw]">
        © {COPYRIGHT_YEAR} Sofia Silva
      </div>
      </div>
    </footer>
  );
}
