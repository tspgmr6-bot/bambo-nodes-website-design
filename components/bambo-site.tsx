import type { ReactNode } from 'react'
import { ArrowRight, Zap } from 'lucide-react'
import { BamboNavigation } from '@/components/bambo-navigation'
import { announcementText } from '@/lib/bambo-config'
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
      <div className="announcement-bar"><span className="announcement-spark"><Zap size={12} aria-hidden="true" /></span><span className="live-dot" /><span className="announcement-main">{announcementText}</span><span className="announcement-divider" /><span className="announcement-subtitle">Premium Minecraft and VPS infrastructure</span><a href="/minecraft-hosting">Explore services <ArrowRight size={13} aria-hidden="true" /></a></div>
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
