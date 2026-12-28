import Link from "next/link";
import { GreetingTitle } from "@/components/GreetingTitle";
import { GREETING_ITALIC_WORDS, GREETING_LINES, GREETING_LINK } from "@/lib/site";

export function Greeting() {
  return (
    <section aria-labelledby="greeting" className="flex min-h-svh flex-col items-center justify-center px-gutter py-section font-serif">
      <GreetingTitle id="greeting" lines={GREETING_LINES} italicWords={GREETING_ITALIC_WORDS} />
      <Link href={GREETING_LINK.href} className="mt-[6svh] text-nav underline underline-offset-4 hover:no-underline">
        {GREETING_LINK.label}
      </Link>
    </section>
  );
}
