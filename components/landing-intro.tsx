'use client'

import Image from 'next/image'
import { useEffect, useState, type ReactNode } from 'react'

export function LandingIntro({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 5000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      {loading && <div className="landing-loader" role="status" aria-label="Loading hosting plans">
        <Image src="/bambo-nodes-logo.png" width={132} height={132} alt="Bambo Nodes" priority />
        <strong>YOUR WORLD IS LOADING</strong>
        <span>Preparing hosting plans</span>
        <div className="landing-loader-progress" aria-hidden="true"><span /></div>
      </div>}
      <div inert={loading || undefined}>{children}</div>
    </>
  )
}
