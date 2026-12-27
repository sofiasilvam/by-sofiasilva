import { ContactBlock } from "@/components/ContactBlock";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      <Header showWordmark={false} />
      <main>
        <Hero />
        <WorkSection />
        <ContactBlock />
      </main>
    </>
  );
}
