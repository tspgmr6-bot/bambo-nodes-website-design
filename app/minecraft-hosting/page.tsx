import type { Metadata } from 'next'
import { BamboSiteFrame } from '@/components/bambo-site'
import {
  AmdPlansSection,
  HeroSection,
  PerformancePlansSection,
  SupportSection,
} from '@/components/bambo-sections'

export const metadata: Metadata = {
  title: 'Minecraft Hosting Plans — BAMBO NODES',
  description:
    'Compare BAMBO NODES AMD EPYC and Performance Minecraft hosting plans, with transparent monthly pricing, 99.9% uptime, and no data loss guarantees.',
}

export default function MinecraftHostingPage() {
  return (
    <BamboSiteFrame>
      <HeroSection variant="minecraft" />
      <AmdPlansSection />
      <PerformancePlansSection />
      <SupportSection />
    </BamboSiteFrame>
  )
}
