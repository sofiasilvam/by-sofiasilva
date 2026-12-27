import Link from "next/link";
import { ContactButton } from "@/components/ContactButton";
import { Wordmark } from "@/components/Wordmark";
import { NAV_LINKS, WORDMARK_TEXT } from "@/lib/site";

type HeaderProps = {
  showWordmark?: boolean;
  contactHref?: string;
};

export function Header({ showWordmark = true, contactHref }: HeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className={`grid grid-cols-[1fr_auto] items-center gap-y-3 px-gutter md:h-header-lg md:grid-cols-[1fr_auto_1fr] ${showWordmark ? "py-5 md:py-0" : "h-header"}`}>
        <div className={`justify-self-start ${showWordmark ? "" : "max-md:hidden"}`}>
          {showWordmark ? (
            <Link href="/" aria-label={`${WORDMARK_TEXT}, home`}>
              <Wordmark className="text-[1.625rem] leading-none" />
            </Link>
          ) : null}
        </div>
        <nav aria-label="Main" className={`md:col-start-2 md:row-start-1 ${showWordmark ? "max-md:col-span-2 max-md:row-start-2" : "max-md:col-start-1 max-md:row-start-1"}`}>
          <ul className="flex gap-6 font-serif text-nav md:gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="justify-self-end max-md:col-start-2 max-md:row-start-1 md:col-start-3 md:row-start-1">
          <ContactButton href={contactHref} />
        </div>
      </div>
    </header>
  );
}
