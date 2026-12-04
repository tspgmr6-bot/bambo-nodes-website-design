import type { ReactNode } from 'react'
import { BamboNavigation } from '@/components/bambo-navigation'
import { PremiumHome } from '@/components/premium-home'
import { SiteFooter } from '@/components/bambo-sections'

export function BamboSiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <BamboNavigation />
      <main>{children}</main>
      <SiteFooter />
    </>
  )
}

export function BamboSite() {
  return (
    <BamboSiteFrame>
      <PremiumHome />
    </BamboSiteFrame>
  )
}
