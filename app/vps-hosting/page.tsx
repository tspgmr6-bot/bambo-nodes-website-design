import type { Metadata } from 'next'
import { BamboSiteFrame } from '@/components/bambo-site'
import { VpsHostingContent } from '@/components/vps-hosting-content'

export const metadata: Metadata = {
  title: 'VPS Hosting Plans | BAMBO NODES',
  description:
    'Compare BAMBO NODES AMD EPYC 7502 VPS plans with LXC virtualization, NVMe storage, Delhi hosting, and regional price display options.',
}

export default function VpsHostingPage() {
  return (
    <BamboSiteFrame>
      <VpsHostingContent />
    </BamboSiteFrame>
  )
}
