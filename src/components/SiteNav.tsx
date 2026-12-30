import Link from "next/link";
import { HOME_NAV_LINKS, PRIMARY_CTA_LABEL, WHATSAPP_URL } from "@/lib/site";

const LINK_CLASSES = "underline-offset-4 hover:underline";

type SiteNavProps = { contactHref?: string };

export function SiteNav({ contactHref = WHATSAPP_URL }: SiteNavProps) {
  const external = /^https?:/.test(contactHref);
  return (
    <nav aria-label="Main">
      <ul className="flex gap-5 font-serif text-nav md:gap-8">
        {HOME_NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={LINK_CLASSES}>
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <a href={contactHref} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={LINK_CLASSES}>
            {PRIMARY_CTA_LABEL}
          </a>
        </li>
      </ul>
    </nav>
  );
}
