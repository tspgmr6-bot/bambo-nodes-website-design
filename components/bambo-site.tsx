import type { ReactNode } from 'react'
import Link from 'next/link'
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
      <div className="announcement-bar"><span className="announcement-spark"><Zap size={12} aria-hidden="true" /></span><span className="live-dot" /><span className="announcement-main">{announcementText}</span><span className="announcement-divider" /><span className="announcement-subtitle">High-performance hosting infrastructure</span><Link href="/#services">View our services <ArrowRight size={13} aria-hidden="true" /></Link></div>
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
