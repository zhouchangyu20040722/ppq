import { HomeHero } from "@/components/home/HomeHero";
import { ConceptPlate } from "@/components/home/ConceptPlate";
import { PlayerIndex } from "@/components/home/PlayerIndex";
import { EraTimeline } from "@/components/home/EraTimeline";
import { DataWall } from "@/components/home/DataWall";
import { ProtagonistGate } from "@/components/home/ProtagonistGate";

/**
 * The index page. Four words in order: ROTATION (hero), RHYTHM (concept),
 * INDEX (the pinned rail), ECHO (the time river), then the numbers, then the
 * protagonist gate that sends you into the featured dossier.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <ConceptPlate />
      <PlayerIndex />
      <EraTimeline />
      <DataWall />
      <ProtagonistGate />
    </>
  );
}
