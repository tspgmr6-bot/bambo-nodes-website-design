import type { Metadata } from 'next'
import { BamboSiteFrame } from '@/components/bambo-site'
import { HostingIntroSection } from '@/components/bambo-sections'

export const metadata: Metadata = {
  title: 'Hosting Services | BAMBO NODES',
  description:
    'Explore BAMBO NODES Minecraft server hosting and VPS hosting, with dedicated plans for communities, creators, and growing workloads.',
}

export default function ServicesPage() {
  return (
    <BamboSiteFrame>
      <HostingIntroSection />
    </BamboSiteFrame>
  )
}
