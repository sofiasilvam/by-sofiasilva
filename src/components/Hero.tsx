import { HeroMosaic } from "@/components/HeroMosaic";
import { TypingWordmark } from "@/components/TypingWordmark";

export function Hero() {
  return (
    <section className="flex h-svh min-h-hero-min flex-col pt-header md:pt-header-lg">
      <div className="relative flex-1 overflow-hidden bg-paper">
        <HeroMosaic />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-scrim-strong to-transparent" />
        <h1 className="absolute inset-x-0 bottom-0 overflow-hidden px-gutter pb-[1svh] text-center whitespace-nowrap text-wordmark tracking-[-0.02em] text-paper">
          <span className="hero-rise inline-block pt-[0.1em] pb-[0.22em] leading-none">
            <TypingWordmark />
          </span>
        </h1>
      </div>
    </section>
  );
}
