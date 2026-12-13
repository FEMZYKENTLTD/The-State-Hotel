import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { BuildingSection } from "@/components/sections/Building";
import { StayPreview } from "@/components/sections/StayPreview";
import { DiningSection } from "@/components/sections/DiningSection";
import { Gallery } from "@/components/sections/Gallery";
import { VisitPanel } from "@/components/sections/VisitPanel";

export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <BuildingSection />
      <StayPreview />
      <DiningSection />
      <Gallery />
      <VisitPanel />
    </>
  );
}
