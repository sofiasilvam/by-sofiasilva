import Link from "next/link";
import { ContactButton } from "@/components/ContactButton";
import { Wordmark } from "@/components/Wordmark";
import { NAV_LINKS } from "@/lib/site";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="grid h-header grid-cols-[1fr_auto] items-center px-gutter md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="by.sofiasilva, home"
          className="justify-self-start"
        >
          <Wordmark className="text-[1.625rem] leading-none" />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 text-[0.9375rem]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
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
