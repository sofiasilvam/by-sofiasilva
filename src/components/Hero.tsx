import { Wordmark } from "@/components/Wordmark";
import { WorkStrip } from "@/components/WorkStrip";

export function Hero() {
  return (
    <section className="flex min-h-[100svh] flex-col px-gutter pt-header pb-gutter">
      <p aria-hidden="true" className="mt-4 -ml-[0.04em] whitespace-nowrap text-wordmark tracking-[-0.02em]">
        <Wordmark />
      </p>
      <h1 className="mt-10 mb-12 max-w-[30rem] text-lead md:mt-12">Graphic designer. Branding, web and UX/UI.</h1>
      <div className="mt-auto">
        <WorkStrip />
      </div>
    </section>
  );
}
