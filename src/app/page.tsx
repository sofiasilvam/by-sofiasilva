import { ContactBlock } from "@/components/ContactBlock";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WorkByCategory } from "@/components/WorkByCategory";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WorkByCategory />
        <ContactBlock />
      </main>
    </>
  );
}
