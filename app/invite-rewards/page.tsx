import type { Metadata } from 'next'
import { BamboSiteFrame } from '@/components/bambo-site'
import { RewardsSection } from '@/components/bambo-sections'

export const metadata: Metadata = {
  title: 'Invite Rewards — BAMBO NODES',
  description:
    'See every BAMBO NODES invite milestone and submit your verified reward claim through Discord support.',
}

export default function InviteRewardsPage() {
  return (
    <BamboSiteFrame>
      <section className="route-intro section-space">
        <div className="page-shell">
          <span className="section-eyebrow"><span className="eyebrow-dot" /> COMMUNITY REWARDS</span>
          <h1>Invite Rewards</h1>
          <p>All reward milestones are reviewed by the BAMBO NODES team. Invite totals are not automatically credited.</p>
        </div>
      </section>
      <RewardsSection />
    </BamboSiteFrame>
  )
}
