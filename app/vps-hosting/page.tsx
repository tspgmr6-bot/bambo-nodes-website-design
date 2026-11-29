import type { Metadata } from 'next'
import { BamboSiteFrame } from '@/components/bambo-site'
import { VpsHostingContent } from '@/components/vps-hosting-content'

export const metadata: Metadata = {
  title: 'VPS Hosting — Coming Soon | BAMBO NODES',
  description:
    'Premium VPS hosting is in preparation. See advertised infrastructure regions, processor details, FAQs, and contact sales without invented plan specifications.',
}

export default function VpsHostingPage() {
  return (
    <BamboSiteFrame>
      <VpsHostingContent />
    </BamboSiteFrame>
  )
}
