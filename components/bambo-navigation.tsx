'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { currencyOptions, languageOptions, useSitePreferences } from '@/components/site-preferences'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Locations', href: '/#locations' },
  { label: 'About Us', href: '/#about' },
  { label: 'Support', href: '/#support' },
]

function PreferenceDropdown<T extends string>({
  label,
  value,
  options,
  onSelect,
}: {
  label: string
  value: T
  options: readonly { code: T; label: string; shortLabel: string; flag: string }[]
  onSelect: (value: T) => void
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const selected = options.find((option) => option.code === value) ?? options[0]

  return (
    <details ref={detailsRef} className="preference-menu">
      <summary aria-label={`${label}: ${selected.label}`}>
        <span className={`country-flag country-flag-${selected.flag}`} aria-hidden="true" />
        <span className="preference-current">{selected.shortLabel}</span>
        <ChevronDown size={12} aria-hidden="true" />
      </summary>
      <div className="preference-options" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.code}
            className="preference-option"
            type="button"
            aria-pressed={option.code === value}
            onClick={() => {
              onSelect(option.code)
              if (detailsRef.current) detailsRef.current.open = false
            }}
          >
            <span className={`country-flag country-flag-${option.flag}`} aria-hidden="true" />
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </details>
  )
}

function SitePreferenceControls({ mobile = false }: { mobile?: boolean }) {
  const { language, setLanguage, currency, setCurrency } = useSitePreferences()

  return (
    <div className={`site-preference-controls${mobile ? ' mobile-preference-controls' : ' nav-preference-controls'}`}>
      <PreferenceDropdown label="Language" value={language} options={languageOptions} onSelect={setLanguage} />
      <PreferenceDropdown label="Price region and currency" value={currency} options={currencyOptions} onSelect={setCurrency} />
    </div>
  )
}

function BrandMark() {
  return (
    <a href="/#home" className="brand-mark" aria-label="Bambo Nodes home">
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
  const pathname = usePathname()
  const orderHref = pathname.startsWith('/vps-hosting') ? '/vps-hosting#vps-plans' : '/minecraft-hosting#plans'

  return (
    <header className="site-header">
      <div className="nav-shell page-shell">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.slice(0, 1).map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
          <details className="services-menu">
            <summary>Services <ChevronDown size={13} aria-hidden="true" /></summary>
            <div className="services-dropdown">
              <a href="/minecraft-hosting">Minecraft Server Hosting</a>
              <a href="/vps-hosting">VPS Hosting</a>
            </div>
          </details>
          {navigation.slice(1).map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <SitePreferenceControls />
          <a className="client-link" href="https://gp.bambonodes.com" target="_blank" rel="noreferrer">
            Client Area <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="button button-primary nav-order" href={orderHref}>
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
        {navigation.slice(0, 1).map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            {item.label}
          </a>
        ))}
        <details className="mobile-services-menu" tabIndex={menuOpen ? 0 : -1}>
          <summary>Services <ChevronDown size={14} aria-hidden="true" /></summary>
          <a href="/minecraft-hosting" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>Minecraft Server Hosting</a>
          <a href="/vps-hosting" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>VPS Hosting</a>
        </details>
        {navigation.slice(1).map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            {item.label}
          </a>
        ))}
        <SitePreferenceControls mobile />
        <a className="mobile-client" href="https://gp.bambonodes.com" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
          Client Area <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a className="button button-primary mobile-order" href={orderHref} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
          Order now <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
