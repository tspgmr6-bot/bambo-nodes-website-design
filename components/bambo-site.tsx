import type { ReactNode } from 'react'
import { BamboNavigation } from '@/components/bambo-navigation'
import {
  AboutSection,
  HeroSection,
  HostingIntroSection,
  LocationsSection,
  SiteFooter,
  SupportSection,
} from '@/components/bambo-sections'

export function BamboSiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="announcement-bar"><span className="live-dot" /> Your next world starts here <span className="announcement-divider" /> Hosting built for communities <a href="/minecraft-hosting">Explore services <span aria-hidden="true">→</span></a></div>
      <BamboNavigation />
      <main>{children}</main>
      <SiteFooter />
    </>
  )
}

export function BamboSite() {
  return (
    <BamboSiteFrame>
      <HeroSection />
      <HostingIntroSection />
      <LocationsSection />
      <AboutSection />
      <SupportSection />
    </BamboSiteFrame>
  )
}
