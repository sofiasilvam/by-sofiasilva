import { Greeting } from "@/components/Greeting";
import { HomeHero } from "@/components/HomeHero";
import { HomeWork } from "@/components/HomeWork";
import { LatestProjects } from "@/components/LatestProjects";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <Greeting />
      <LatestProjects />
      <HomeWork />
    </main>
  );
}
