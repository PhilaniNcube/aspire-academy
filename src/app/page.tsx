import "@/features/home/components/home.css";
import { CommunitySkillsBand } from "@/features/home/components/community-skills-band";
import { FinalCtaSection } from "@/features/home/components/final-cta-section";
import { GallerySection } from "@/features/home/components/gallery-section";
import { HeroSection } from "@/features/home/components/hero-section";
import { ImpactStatsBand } from "@/features/home/components/impact-stats-band";
import { ProgrammesSection } from "@/features/home/components/programmes-section";
import { PurposeSection } from "@/features/home/components/purpose-section";
import { RoomToLearnSection } from "@/features/home/components/room-to-learn-section";
import { SiteFooter } from "@/features/home/components/site-footer";
import { SiteHeader } from "@/features/home/components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ImpactStatsBand />
        <PurposeSection />
        <ProgrammesSection />
        <RoomToLearnSection />
        <GallerySection />
        <CommunitySkillsBand />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
