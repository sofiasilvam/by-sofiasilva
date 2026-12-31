import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { WorkGallery } from "@/components/WorkGallery";
import { WORDMARK_TEXT } from "@/lib/site";

const PAGE_TITLE = "Work";

export const metadata: Metadata = { title: `${PAGE_TITLE}, ${WORDMARK_TEXT}` };

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="px-gutter pt-header pb-section md:pt-header-lg">
        <h1 className="py-[12svh] text-center font-serif text-work-page-title md:py-[14svh]">{PAGE_TITLE}</h1>
        <WorkGallery />
      </main>
    </>
  );
}
