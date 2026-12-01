'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Cloud,
  Gamepad2,
  MapPin,
  Menu,
  Server,
  UserRound,
  X,
} from 'lucide-react'
import { currencyOptions, languageOptions, useSitePreferences } from '@/components/site-preferences'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/#about' },
  { label: 'Support', href: '/#support' },
]

const serviceLinks = [
  {
    title: 'Minecraft Server Hosting',
    description: 'High-performance hosting for your next world.',
    href: '/minecraft-hosting',
    icon: Gamepad2,
  },
  {
    title: 'VPS Hosting',
    description: 'Powerful virtual servers, built to scale.',
    href: '/vps-hosting',
    icon: Cloud,
  },
]

const locationLinks = [
  { name: 'India · Delhi', hardware: 'AMD EPYC 7502' },
  { name: 'India · Mumbai', hardware: 'AMD EPYC 9' },
  { name: 'Dubai', hardware: 'Intel Xeon Platinum' },
  { name: 'France', hardware: 'AMD Ryzen 9' },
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
  const [openDropdown, setOpenDropdown] = useState<'services' | 'locations' | null>(null)
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const orderHref = pathname.startsWith('/vps-hosting')
    ? '/vps-hosting#vps-plans'
    : pathname.startsWith('/minecraft-hosting')
      ? '/minecraft-hosting#plans'
      : '/services'

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null)
        setMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header ref={headerRef} className="site-header">
      <div className="nav-shell page-shell">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/">Home</a>
          <div
            className={`nav-dropdown${openDropdown === 'services' ? ' is-open' : ''}`}
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className="nav-dropdown-trigger"
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-controls="services-dropdown"
              onClick={() => setOpenDropdown('services')}
            >
              Services <ChevronDown size={13} aria-hidden="true" />
            </button>
            <div className="services-dropdown" id="services-dropdown" aria-label="Hosting services">
              <div className="mega-dropdown-heading">
                <span>BUILT FOR YOUR NEXT MOVE</span>
                <p>Two ways to power what matters.</p>
              </div>
              <div className="services-dropdown-grid">
                {serviceLinks.map(({ title, description, href, icon: Icon }) => (
                  <a className="service-dropdown-card" href={href} key={href}>
                    <span className="dropdown-icon"><Icon size={19} aria-hidden="true" /></span>
                    <span className="dropdown-card-copy"><b>{title}</b><small>{description}</small></span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div
            className={`nav-dropdown${openDropdown === 'locations' ? ' is-open' : ''}`}
            onMouseEnter={() => setOpenDropdown('locations')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className="nav-dropdown-trigger"
              type="button"
              aria-expanded={openDropdown === 'locations'}
              aria-controls="locations-dropdown"
              onClick={() => setOpenDropdown('locations')}
            >
              Locations <ChevronDown size={13} aria-hidden="true" />
            </button>
            <div className="locations-dropdown" id="locations-dropdown" aria-label="Hosting locations">
              <div className="mega-dropdown-heading">
                <span>OUR INFRASTRUCTURE</span>
                <p>Find your closest node.</p>
              </div>
              {locationLinks.map((location) => (
                <a className="location-dropdown-link" href="/#locations" key={location.name}>
                  <span className="location-dropdown-icon"><MapPin size={15} aria-hidden="true" /></span>
                  <span><b>{location.name}</b><small>{location.hardware}</small></span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          {navigation.slice(1).map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <SitePreferenceControls />
          <a className="client-link" href="https://gp.bambonodes.com" target="_blank" rel="noreferrer">
            <UserRound size={15} aria-hidden="true" /> Client Area <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a className="button button-primary nav-order" href={orderHref}>
            Get started <ArrowRight size={14} aria-hidden="true" />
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
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <a href="/" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>Home</a>
        <details className="mobile-services-menu" tabIndex={menuOpen ? 0 : -1}>
          <summary>Services <ChevronDown size={14} aria-hidden="true" /></summary>
          {serviceLinks.map(({ title, href }) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{title}</a>
          ))}
        </details>
        <details className="mobile-services-menu" tabIndex={menuOpen ? 0 : -1}>
          <summary>Locations <ChevronDown size={14} aria-hidden="true" /></summary>
          {locationLinks.map((location) => (
            <a href="/#locations" key={location.name} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{location.name}</a>
          ))}
        </details>
        {navigation.slice(1).map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
            {item.label}
          </a>
        ))}
        <SitePreferenceControls mobile />
        <a className="mobile-client" href="https://gp.bambonodes.com" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
          <UserRound size={14} aria-hidden="true" /> Client Area <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a className="button button-primary mobile-order" href={orderHref} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
          Get started <ArrowRight size={14} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
