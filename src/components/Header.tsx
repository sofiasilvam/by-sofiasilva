import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Wordmark } from "@/components/Wordmark";
import { WORDMARK_TEXT } from "@/lib/site";

type HeaderProps = { contactHref?: string };

export function Header({ contactHref }: HeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-gutter py-5 md:py-7">
      <Link href="/" aria-label={`${WORDMARK_TEXT}, home`} className="text-nav">
        <Wordmark />
      </Link>
      <SiteNav contactHref={contactHref} />
    </header>
  );
}
