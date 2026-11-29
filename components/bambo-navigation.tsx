'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { orderUrls } from '@/lib/bambo-config'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Minecraft Hosting', href: '#minecraft-hosting' },
  { label: 'Performance Plans', href: '#performance' },
  { label: 'Locations', href: '#locations' },
  { label: 'Invite Rewards', href: '#rewards' },
  { label: 'About Us', href: '#about' },
  { label: 'Support', href: '#support' },
]

function BrandMark() {
  return (
    <a href="#home" className="brand-mark" aria-label="Bambo Nodes home">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M18 3 32 11v14L18 33 4 25V11L18 3Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="m18 3 14 8-14 8-14-8 14-8Z" fill="currentColor" fillOpacity=".2" />
          <path d="M18 19v14m0-14L4 11m14 8 14-8" stroke="currentColor" strokeWidth="1.5" />
          <path d="m12 14 6 3.5 6-3.5M12 22l6 3.5 6-3.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="brand-name">BAMBO<span>NODES</span></span>
    </a>
  )
}

export function BamboNavigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-shell page-shell">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="client-link" href={orderUrls.clientArea} target="_blank" rel="noreferrer">
            Client area <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="button button-primary nav-order" href="#plans">
            Order now <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            {item.label}
          </a>
        ))}
        <a className="mobile-client" href={orderUrls.clientArea} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
          Client area <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a className="button button-primary mobile-order" href="#plans" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
          Explore plans <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
