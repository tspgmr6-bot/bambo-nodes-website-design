import Image from 'next/image'
import type { ReactNode } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  Box,
  Check,
  CircleHelp,
  Cloud,
  Cpu,
  Gamepad2,
  Database,
  Gem,
  Gift,
  HardDrive,
  Headphones,
  Layers3,
  MapPin,
  Medal,
  Mountain,
  Package,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import { LocalizedPrice, RegionalPriceNote } from '@/components/site-preferences'
import {
  amdPlans,
  discordTicketUrl,
  inviteRewards,
  locations,
  orderUrls,
  getPlanOrderUrl,
  performancePlans,
  type HostingPlan,
} from '@/lib/bambo-config'

const heroHighlights = [
  { icon: Cpu, label: 'Enterprise hardware', value: 'AMD EPYC processors' },
  { icon: MapPin, label: 'Global locations', value: 'Delhi · Mumbai · Dubai · France' },
  { icon: Zap, label: 'Automated deployment', value: 'A faster start for your world' },
  { icon: Headphones, label: 'Dedicated support', value: 'Community-first assistance' },
]

function SectionEyebrow({ children }: { children: ReactNode }) {
  return <span className="section-eyebrow"><span className="eyebrow-dot" />{children}</span>
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow: string
  title: ReactNode
  description: string
  align?: 'center' | 'left'
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export function HeroSection({ variant = 'home' }: { variant?: 'home' | 'minecraft' }) {
  const isMinecraft = variant === 'minecraft'
  const primaryHref = isMinecraft ? '#plans' : '#services'

  return (
    <section className={`hero-section${isMinecraft ? ' hero-section-minecraft' : ' hero-section-home'}`} id="home">
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="live-dot" /> HIGH PERFORMANCE HOSTING WITHOUT LIMITS</div>
          <h1>{isMinecraft ? <>BUILD YOUR SERVER.<br /><span>GROW YOUR WORLD.</span></> : <>HOST YOUR WORLD.<br /><span>UNLEASH YOUR POWER.</span></>}</h1>
          <p className="hero-description">
            {isMinecraft
              ? 'High-performance Minecraft server hosting with powerful AMD infrastructure, NVMe storage, and a community-focused team behind you.'
              : 'Premium Minecraft and VPS hosting powered by enterprise-grade infrastructure, high-performance processors, and reliable support.'}
          </p>
          <div className="hero-actions">
            <a className="button button-primary button-large" href={primaryHref}>
              {isMinecraft ? 'Explore Minecraft plans' : 'Explore services'} <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-secondary button-large" href={orderUrls.discord} target="_blank" rel="noreferrer">
              Join Discord <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-note"><span className="note-line" /> Two focused services. One serious infrastructure partner.</div>
          <div className="hero-service-chips" aria-label="Hosting services">
            <a href="/minecraft-hosting"><span className="service-chip-mark"><Gamepad2 size={14} aria-hidden="true" /></span>Minecraft Hosting<ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href="/vps-hosting"><span className="service-chip-mark"><Cloud size={14} aria-hidden="true" /></span>VPS Hosting<ArrowUpRight size={12} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <div className="art-glow" />
          <div className="art-scanline" aria-hidden="true" />
          <Image
            src="/bambo-hero-cinematic.png"
            alt="A cinematic emerald-lit server rack framed by floating voxel-inspired blocks"
            width={1024}
            height={1024}
            priority
            sizes="(max-width: 580px) 100vw, (max-width: 820px) 46vw, 48vw"
            className="hero-image"
          />
          <div className="floating-chip chip-server"><span className="chip-icon"><Server size={15} aria-hidden="true" /></span><span><b>AMD EPYC</b><small>Enterprise processors</small></span></div>
          <div className="floating-chip chip-storage"><span className="chip-icon"><HardDrive size={15} aria-hidden="true" /></span><span><b>NVMe infrastructure</b><small>Built for responsive worlds</small></span></div>
          <div className="art-caption"><span className="caption-square" /> ENGINEERED FOR WHAT YOU BUILD</div>
        </div>
      </div>
      <div className="hero-highlights page-shell" aria-label="BAMBO NODES infrastructure highlights">
        {heroHighlights.map(({ icon: Icon, label, value }) => (
          <div className="highlight-item" key={label}>
            <span className="highlight-icon"><Icon size={17} aria-hidden="true" /></span>
            <span className="highlight-copy"><small>{label}</small><b>{value}</b></span>
          </div>
        ))}
      </div>
      <a className="scroll-cue" href={primaryHref} aria-label={isMinecraft ? 'View Minecraft hosting plans' : 'Explore hosting services'}><ArrowDown size={17} aria-hidden="true" /></a>
    </section>
  )
}

function PlanCard({
  plan,
  variant,
}: {
  plan: HostingPlan
  variant: 'amd' | 'performance'
}) {
  const href = getPlanOrderUrl(variant, plan.name)
  return (
    <article className={`plan-card${plan.popular ? ' is-popular' : ''}`}>
      {plan.popular && <span className="popular-badge"><Sparkles size={12} aria-hidden="true" /> POPULAR CHOICE</span>}
      <div className="plan-card-top">
        <div className="plan-icon"><Server size={18} aria-hidden="true" /></div>
        <span className="plan-tier">{variant === 'amd' ? 'EPYC SERIES' : 'PERFORMANCE SERIES'}</span>
      </div>
      <h3>{plan.name}</h3>
      <div className="plan-ram"><span>{plan.ram}</span><small>{variant === 'amd' ? 'DDR4 RAM' : 'RAM'}</small></div>
      <div className="plan-specs">
        <div><span className="spec-icon"><Cpu size={15} /></span><span>CPU</span><b>{plan.cpu}</b></div>
        <div><span className="spec-icon"><Database size={15} /></span><span>Storage</span><b>{plan.storage}</b></div>
        {variant === 'amd' && <div><span className="spec-icon"><MapPin size={15} /></span><span>Region</span><b>India · Delhi</b></div>}
      </div>
      <div className="plan-price"><strong><LocalizedPrice amountInr={plan.priceInr} /></strong><span>/ month</span></div>
      <a className={`button plan-button${plan.popular ? ' button-primary' : ' button-outline'}`} href={href} target="_blank" rel="noreferrer">
        Order now <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </article>
  )
}

function PlanGrid({ plans, variant }: { plans: HostingPlan[]; variant: 'amd' | 'performance' }) {
  return (
    <>
      <div className={`plan-grid ${variant === 'amd' ? 'amd-grid' : 'performance-grid'}`}>
        {plans.map((plan) => <PlanCard key={plan.name} plan={plan} variant={variant} />)}
      </div>
      <RegionalPriceNote />
    </>
  )
}

export function AmdPlansSection() {
  return (
    <section className="hosting-section section-space" id="minecraft-hosting">
      <div className="page-shell">
        <div className="section-meta-row">
          <SectionHeading
            eyebrow="AMD EPYC HOSTING"
            title={<>Big worlds need <span>big hardware.</span></>}
            description="Massive memory. Powerful processors. Built for demanding Minecraft communities."
            align="left"
          />
          <div className="processor-note"><span className="processor-dot" /><div><small>PROCESSOR</small><b>AMD EPYC 7502</b><span>India · Delhi</span></div></div>
        </div>
        <div id="plans" className="plan-anchor">
          <PlanGrid plans={amdPlans} variant="amd" />
        </div>
        <div className="included-strip">
          <span className="included-label">EVERY EPYC PLAN INCLUDES</span>
          <span><Check size={14} /> Dedicated IPv4</span>
          <span><Check size={14} /> Unmetered bandwidth</span>
          <span><Check size={14} /> NVMe SSD storage</span>
          <span><Check size={14} /> DDR4 memory</span>
        </div>
      </div>
    </section>
  )
}

export function PerformancePlansSection() {
  return (
    <section className="performance-section section-space" id="performance">
      <div className="page-shell">
        <div className="section-meta-row">
          <SectionHeading
            eyebrow="PERFORMANCE MC SERVER PLANS"
            title={<>Your next server starts <span>right here.</span></>}
            description="Affordable Minecraft hosting on AMD EPYC 9 infrastructure, ready to scale with your community."
            align="left"
          />
          <div className="processor-note processor-note-purple"><span className="processor-dot" /><div><small>PROCESSOR</small><b>AMD EPYC 9</b><span>India · Mumbai</span></div></div>
        </div>
        <PlanGrid plans={performancePlans} variant="performance" />
        <div className="performance-benefits" aria-label="Performance plan benefits">
          <span><Headphones size={15} aria-hidden="true" /><b>24/7 support</b></span>
          <span><HardDrive size={15} aria-hidden="true" /><b>SSD storage</b></span>
          <span><Cpu size={15} aria-hidden="true" /><b>AMD EPYC 9</b></span>
        </div>
        <div className="performance-footnote"><ShieldCheck size={16} /> Uptime is presented as a target, not an SLA-backed guarantee.</div>
      </div>
    </section>
  )
}

function LocationFlag({ flag }: { flag: 'india' | 'uae' | 'france' }) {
  return (
    <span className={`location-flag flag-${flag}`} aria-hidden="true">
      {flag === 'india' ? <><i /><i /><i /><b /></> : flag === 'uae' ? <><i /><i /><i /><b /></> : <><i /><i /><i /></>}
    </span>
  )
}

export function HostingIntroSection() {
  return (
    <section className="service-intro-section section-space" id="services">
      <div className="page-shell">
        <SectionHeading
          eyebrow="TWO SERVICES. ONE STANDARD."
          title={<>POWERFUL HOSTING.<br /><span>BUILT FOR YOUR WORLD.</span></>}
          description="Choose focused infrastructure for your next Minecraft community or the projects you want to run your own way."
        />
        <div className="service-intro-grid">
          <article className="service-intro-card service-intro-minecraft">
            <div className="service-card-copy">
              <span className="service-intro-kicker"><span className="service-status-dot" /> MINECRAFT SERVER HOSTING</span>
              <h3>Your world,<br /><span>your rules.</span></h3>
              <p>High-performance Minecraft hosting with AMD EPYC and Performance plans for worlds that deserve a dependable home.</p>
              <div className="service-feature-list">
                <span><Cpu size={14} aria-hidden="true" /> Purpose-built plan tiers</span>
                <span><HardDrive size={14} aria-hidden="true" /> NVMe and SSD storage</span>
                <span><Headphones size={14} aria-hidden="true" /> Community-first support</span>
              </div>
              <a className="button button-primary" href="/minecraft-hosting">Explore Minecraft plans <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="service-card-visual service-card-visual-minecraft" aria-hidden="true">
              <div className="service-visual-grid" />
              <Image src="/bambo-hero-cinematic.png" alt="" fill sizes="(max-width: 680px) 100vw, 42vw" className="service-card-image" />
              <span className="service-visual-label"><span /> WORLD NODE / 01</span>
            </div>
          </article>
          <article className="service-intro-card service-intro-vps">
            <div className="service-card-copy">
              <span className="service-intro-kicker"><span className="service-status-dot" /> VPS HOSTING</span>
              <h3>More room<br /><span>to build.</span></h3>
              <p>Powerful virtual private servers with AMD EPYC hardware, LXC virtualization, and clear monthly plan details.</p>
              <div className="service-feature-list">
                <span><Server size={14} aria-hidden="true" /> Five available configurations</span>
                <span><HardDrive size={14} aria-hidden="true" /> NVMe SSD storage</span>
                <span><MapPin size={14} aria-hidden="true" /> Delhi, India location</span>
              </div>
              <a className="button button-secondary" href="/vps-hosting">Discover VPS hosting <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="service-card-visual service-card-visual-vps" aria-hidden="true">
              <div className="service-visual-grid" />
              <Image src="/bambo-vps-rack.png" alt="" fill sizes="(max-width: 680px) 100vw, 42vw" className="service-card-image" />
              <span className="service-visual-label"><span /> VPS NODE / 02</span>
            </div>
          </article>
        </div>
        <div className="service-promo-strip">
          <span><ShieldCheck size={17} aria-hidden="true" /> Enterprise-grade infrastructure</span>
          <span><MapPin size={17} aria-hidden="true" /> Multiple global locations</span>
          <a href="/#support">Talk to our team <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

export function LocationsSection() {
  return (
    <section className="locations-section section-space" id="locations">
      <div className="page-shell">
        <SectionHeading
          eyebrow="GLOBAL LOCATIONS"
          title={<>Closer to your <span>community.</span></>}
          description="Choose a region to find the hardware that fits your next Minecraft world."
        />
        <div className="location-grid">
          {locations.map((location, index) => (
            <article className={`location-card location-card-${index + 1}`} key={`${location.country}-${location.city ?? 'region'}`}>
              <div className="location-art">
                <div className="location-art-grid" />
                <div className="location-monument" aria-hidden="true"><span /><span /><span /></div>
                <div className="location-code">REGION 0{index + 1}</div>
                <LocationFlag flag={location.flag} />
              </div>
              <div className="location-body">
                {location.city && <span className="location-city"><MapPin size={13} /> {location.city}</span>}
                <h3>{location.country}</h3>
                <div className="location-processor"><Cpu size={14} /><span>{location.processor}</span></div>
                {location.country === 'India' ? (
                  <a className="text-link" href="/minecraft-hosting#plans">Explore India plans <ArrowRight size={15} /></a>
                ) : (
                  <a className="text-link" href={discordTicketUrl} target="_blank" rel="noreferrer">Ask about this location <ArrowUpRight size={15} /></a>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="location-note">Regional plan availability can vary. Reach out to our team for current options.</p>
      </div>
    </section>
  )
}

const rewardIcons = [Blocks, Layers3, Mountain, Medal, Gem, Sparkles, Box, Package, Gift]

export function RewardsSection() {
  return (
    <section className="rewards-section section-space" id="rewards">
      <div className="page-shell">
        <div className="rewards-heading-wrap">
          <SectionHeading
            eyebrow="BAMBO NODES INVITE REWARDS"
            title={<>INVITE MORE.<br /><span>EARN MORE.</span></>}
            description="Invite new members to BAMBO NODES and unlock exclusive hosting resources as you reach each milestone!"
          />
        </div>
        <div className="reward-grid">
          {inviteRewards.map((reward, index) => {
            const Icon = rewardIcons[index]
            return (
              <article className="reward-card" key={reward.invites}>
                <div className="reward-card-top"><span className="reward-icon"><Icon size={19} aria-hidden="true" /></span><span className="reward-index">MILESTONE {String(index + 1).padStart(2, '0')}</span></div>
                <h3>{reward.invites}<small> INVITES</small></h3>
                <div className="reward-divider" />
                <ul>
                  <li><span>RAM reward</span><b>{reward.ram}</b></li>
                  <li><span>CPU reward</span><b>{reward.cpu}</b></li>
                  <li><span>Storage reward</span><b>{reward.storage}</b></li>
                </ul>
              </article>
            )
          })}
        </div>
        <div className="reward-rules">
          <div className="rules-heading"><BadgeCheck size={19} /><b>Keep it fair, keep it real.</b></div>
          <p>Adopting the official server tag is mandatory. Old invites won&apos;t count. Fake, bot, and invalid invites are prohibited. All members must follow server rules.</p>
          <div className="claim-row"><span><b className="claim-label">CLAIM YOUR REWARDS</b><br />Reached a milestone? Open a support ticket and submit your invite proof.</span><a className="button button-primary" href={orderUrls.rewards} target="_blank" rel="noreferrer">Join Discord &amp; start inviting <ArrowUpRight size={15} /></a></div>
        </div>
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section className="about-section section-space" id="about">
      <div className="page-shell about-layout">
        <div className="about-visual" aria-hidden="true">
          <div className="about-cube about-cube-back" />
          <div className="about-cube about-cube-front"><span /><span /><span /></div>
          <div className="about-orbit" />
          <div className="about-label"><span className="live-dot" /> COMMUNITY FIRST</div>
        </div>
        <div className="about-copy">
          <SectionHeading
            eyebrow="ABOUT BAMBO NODES"
            title={<>BUILT FOR MINECRAFT <span>COMMUNITIES.</span></>}
            description="BAMBO NODES delivers powerful and affordable Minecraft server hosting with modern infrastructure, high-performance hardware, and community-focused support. Whether you're starting a small survival server or managing a large Minecraft network, we have a plan for your journey."
            align="left"
          />
          <a className="text-link" href="#support">Meet your support team <ArrowRight size={15} /></a>
        </div>
      </div>
    </section>
  )
}

export function SupportSection() {
  return (
    <section className="support-section" id="support">
      <div className="page-shell support-panel">
        <div className="support-emblem"><CircleHelp size={23} aria-hidden="true" /></div>
        <div className="support-copy"><SectionEyebrow>HERE WHEN YOU NEED US</SectionEyebrow><h2>Need help? We&apos;re here <span>24/7.</span></h2><p>Our support team is ready to assist with your Minecraft hosting experience.</p><div className="support-destination"><span className="support-live-dot" /><span>Main support destination</span><b>Discord · Support tickets</b></div></div>
        <div className="support-actions">
          <a className="button button-primary button-large" href={discordTicketUrl} target="_blank" rel="noreferrer">Create support ticket <ArrowUpRight size={16} /></a>
          <a className="button button-secondary button-large" href={orderUrls.discord} target="_blank" rel="noreferrer">Join Discord <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand-mark" href="/#home" aria-label="Bambo Nodes home"><span className="brand-symbol" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M18 3 32 11v14L18 33 4 25V11L18 3Z" stroke="currentColor" strokeWidth="1.5"/><path d="m18 3 14 8-14 8-14-8 14-8Z" fill="currentColor" fillOpacity=".2"/><path d="M18 19v14m0-14L4 11m14 8 14-8" stroke="currentColor" strokeWidth="1.5"/></svg></span><span className="brand-name">BAMBO<span>NODES</span></span></a><p>Serious server hardware.<br />A better home for your next world.</p><a className="footer-discord" href={orderUrls.discord} target="_blank" rel="noreferrer"><span className="support-live-dot" /> Find us on Discord <ArrowUpRight size={14} /></a></div>
          <div className="footer-links"><div><b>EXPLORE</b><a href="/minecraft-hosting">Minecraft hosting</a><a href="/vps-hosting">VPS hosting</a><a href="/#locations">Locations</a><a href="/invite-rewards">Invite rewards</a></div><div><b>COMPANY</b><a href="/#about">About us</a><a href="/#support">Support</a><a href="/#legal">Terms of service</a><a href="/#legal">Privacy policy</a><a href="/#legal">Refund policy</a></div></div>
        </div>
        <div className="legal-note" id="legal"><ShieldCheck size={15} /><p>For current Terms of Service, Privacy Policy, and Refund Policy details, please contact us through the official Discord support ticket channel.</p><a href={discordTicketUrl} target="_blank" rel="noreferrer">Contact support <ArrowUpRight size={13} /></a></div>
        <div className="footer-bottom"><span>© 2026 BAMBO NODES. All rights reserved.</span><span className="footer-status"><span className="live-dot" /> Hosting for your next world</span></div>
      </div>
    </footer>
  )
}
