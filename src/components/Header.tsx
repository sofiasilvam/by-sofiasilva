import Link from "next/link";
import { ContactButton } from "@/components/ContactButton";
import { Wordmark } from "@/components/Wordmark";
import { NAV_LINKS } from "@/lib/site";

type HeaderProps = {
  showWordmark?: boolean;
};

export function Header({ showWordmark = true }: HeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="grid h-header grid-cols-[1fr_auto] items-center px-gutter md:h-header-lg md:grid-cols-[1fr_auto_1fr]">
        <div className="justify-self-start">
          {showWordmark ? (
            <Link href="/" aria-label="by.sofiasilva, home">
              <Wordmark className="text-[1.625rem] leading-none" />
            </Link>
          ) : null}
        </div>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-10 font-serif text-nav">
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
        <div className="justify-self-end">
          <ContactButton />
        </div>
      </div>
    </header>
  );
}
