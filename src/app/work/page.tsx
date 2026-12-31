import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { WorkScroller } from "@/components/WorkScroller";
import { WORDMARK_TEXT } from "@/lib/site";

const PAGE_TITLE = "Work";

export const metadata: Metadata = { title: `${PAGE_TITLE}, ${WORDMARK_TEXT}` };

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="px-gutter pt-header md:pt-0">
        <h1 className="sr-only">{PAGE_TITLE}</h1>
        <WorkScroller />
      </main>
    </>
  );
}
