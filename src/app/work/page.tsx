import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { WorkIndex } from "@/components/WorkIndex";
import { WORDMARK_TEXT } from "@/lib/site";

const PAGE_TITLE = "Work";

export const metadata: Metadata = { title: `${PAGE_TITLE}, ${WORDMARK_TEXT}` };

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="px-gutter pt-header-stacked pb-section md:pt-header-lg">
        <h1 className="sr-only">{PAGE_TITLE}</h1>
        <div className="pt-10 md:pt-16">
          <WorkIndex />
        </div>
      </main>
    </>
  );
}
