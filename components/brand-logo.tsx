import { useId } from 'react'
import Link from 'next/link'

export function BrandLogo() {
  const filterId = useId()

  return (
    <Link href="/#home" className="brand-mark" aria-label="Bambo Nodes home">
      <svg className="brand-logo" viewBox="0 22 128 76" aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.5 0.5 0.5 0 -0.07" />
          </filter>
        </defs>
        <image href="/bambo-nodes-logo.png" width="128" height="128" filter={`url(#${filterId})`} />
      </svg>
    </Link>
  )
}
