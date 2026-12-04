'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { currencyOptions, languageOptions, useSitePreferences } from '@/components/site-preferences'
import { BrandLogo } from '@/components/brand-logo'
import { orderUrls } from '@/lib/bambo-config'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Minecraft Hosting', href: '/minecraft-hosting' },
  { label: 'VPS Hosting', href: '/vps-hosting' },
  { label: 'About', href: '/#about' },
  { label: 'Discord', href: orderUrls.discord, external: true },
]

function PreferenceDropdown<T extends string>({ label, value, options, onSelect }: { label: string; value: T; options: readonly { code: T; label: string; shortLabel: string; flag: string }[]; onSelect: (value: T) => void }) {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const selected = options.find((option) => option.code === value) ?? options[0]
  return <details ref={detailsRef} className="preference-menu"><summary aria-label={`${label}: ${selected.label}`}><span className={`country-flag country-flag-${selected.flag}`} aria-hidden="true" /><span className="preference-current">{selected.shortLabel}</span><ChevronDown size={12} aria-hidden="true" /></summary><div className="preference-options" aria-label={label}>{options.map((option) => <button key={option.code} className="preference-option" type="button" aria-pressed={option.code === value} onClick={() => { onSelect(option.code); if (detailsRef.current) detailsRef.current.open = false }}><span className={`country-flag country-flag-${option.flag}`} aria-hidden="true" /><span>{option.label}</span></button>)}</div></details>
}

function SitePreferenceControls({ mobile = false }: { mobile?: boolean }) {
  const { language, setLanguage, currency, setCurrency } = useSitePreferences()
  return <div className={`site-preference-controls${mobile ? ' mobile-preference-controls' : ' nav-preference-controls'}`}><PreferenceDropdown label="Language" value={language} options={languageOptions} onSelect={setLanguage} /><PreferenceDropdown label="Price region and currency" value={currency} options={currencyOptions} onSelect={setCurrency} /></div>
}

export function BamboNavigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) { if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false) }
    function handleKeyDown(event: KeyboardEvent) { if (event.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => { document.removeEventListener('pointerdown', handlePointerDown); document.removeEventListener('keydown', handleKeyDown) }
  }, [])
  return <header ref={headerRef} className="site-header"><div className="nav-shell page-shell"><BrandLogo /><nav className="desktop-nav" aria-label="Main navigation">{links.map((link) => <Link key={link.label} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}>{link.label}</Link>)}</nav><div className="nav-actions"><SitePreferenceControls /><Link className="client-link" href="/client-area/sign-in">Login</Link><Link className="button button-primary nav-order" href="/client-area">Client Area <ArrowUpRight size={13} aria-hidden="true" /></Link></div><button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button></div><nav id="mobile-navigation" className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>{links.map((link) => <Link key={link.label} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{link.label}</Link>)}<SitePreferenceControls mobile /><Link href="/client-area/sign-in" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>Login</Link><Link className="button button-primary mobile-order" href="/client-area" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>Client Area <ArrowUpRight size={14} aria-hidden="true" /></Link></nav></header>
}
