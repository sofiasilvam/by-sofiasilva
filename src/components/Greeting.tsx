import Link from "next/link";
import { GREETING_LINES, GREETING_LINK } from "@/lib/site";

export function Greeting() {
  return (
    <section aria-labelledby="greeting" className="flex min-h-svh flex-col items-center justify-center px-gutter py-section font-serif">
      <h2 id="greeting" className="text-greeting tracking-[-0.025em]">
        {GREETING_LINES.map((line) => (
          <span key={line} className="flex justify-between gap-x-[0.24em] whitespace-nowrap">
            {line.split(" ").map((word, index) => (
              <span key={`${word}-${index}`}>{word}</span>
            ))}
          </span>
        ))}
      </h2>
      <Link href={GREETING_LINK.href} className="mt-[6svh] text-nav underline underline-offset-4 hover:no-underline">
        {GREETING_LINK.label}
      </Link>
    </section>
  );
}
