import { BamboNavigation } from '@/components/bambo-navigation'
import {
  AboutSection,
  AmdPlansSection,
  HeroSection,
  LocationsSection,
  PerformancePlansSection,
  RewardsSection,
  SiteFooter,
  SupportSection,
} from '@/components/bambo-sections'

export function BamboSite() {
  return (
    <>
      <div className="announcement-bar"><span className="live-dot" /> Your next world starts here <span className="announcement-divider" /> Minecraft hosting built for communities <a href="#plans">Explore plans <span aria-hidden="true">→</span></a></div>
      <BamboNavigation />
      <main>
        <HeroSection />
        <AmdPlansSection />
        <PerformancePlansSection />
        <LocationsSection />
        <RewardsSection />
        <AboutSection />
        <SupportSection />
      </main>
      <SiteFooter />
    </>
  )
}
