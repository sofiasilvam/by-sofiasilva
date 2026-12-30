import { Greeting } from "@/components/Greeting";
import { HomeHero } from "@/components/HomeHero";
import { LatestProjects } from "@/components/LatestProjects";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <Greeting />
      <LatestProjects />
    </main>
  );
}
