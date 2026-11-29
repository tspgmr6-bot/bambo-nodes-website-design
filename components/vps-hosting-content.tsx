import {
  ArrowRight,
  ArrowUpRight,
  CircleHelp,
  Cpu,
  HardDrive,
  Layers3,
  MapPin,
  Server,
  ShieldCheck,
} from 'lucide-react'
import { discordTicketUrl } from '@/lib/bambo-config'

const advertisedInfrastructure = [
  { location: 'Delhi, India', processor: 'AMD EPYC 7502', tag: 'India' },
  { location: 'Mumbai, India', processor: 'AMD EPYC 9', tag: 'India' },
  { location: 'Dubai, UAE', processor: 'Intel Xeon Platinum', tag: 'UAE' },
  { location: 'France', processor: 'AMD Ryzen 9', tag: 'Europe' },
]

const benefits = [
  {
    icon: Cpu,
    title: 'Performance-focused hardware',
    text: 'Processor information is shown from the currently advertised BAMBO NODES infrastructure.',
  },
  {
    icon: MapPin,
    title: 'Multiple regions',
    text: 'Regional VPS availability will be confirmed before plans open for orders.',
  },
  {
    icon: HardDrive,
    title: 'Storage details to follow',
    text: 'Disk media and capacity will be published with the actual VPS plans; no sizes are assumed here.',
  },
  {
    icon: Layers3,
    title: 'Virtualization details to follow',
    text: 'The virtualization technology and isolation model will be stated when confirmed by the administrator.',
  },
]

const questions = [
  {
    question: 'When can I order a VPS?',
    answer: 'VPS orders are not open yet. This page will be updated after real plans and pricing are configured.',
  },
  {
    question: 'What are the VPS prices and specifications?',
    answer: 'They have not been set. BAMBO NODES will publish the confirmed RAM, CPU, storage, virtualization, and price for each plan before accepting orders.',
  },
  {
    question: 'Which locations will be available?',
    answer: 'The site currently advertises infrastructure in Delhi, Mumbai, Dubai, and France. VPS-specific availability at each location is still to be confirmed.',
  },
]

export function VpsHostingContent() {
  return (
    <>
      <section className="vps-hero section-space">
        <div className="page-shell vps-hero-grid">
          <div className="vps-hero-copy">
            <span className="section-eyebrow"><span className="eyebrow-dot" /> PREMIUM VPS HOSTING</span>
            <h1>More room to build.<br /><span>Built for what&apos;s next.</span></h1>
            <p>We&apos;re preparing premium virtual servers on BAMBO NODES infrastructure. Confirmed plans will be published before ordering opens.</p>
            <div className="vps-hero-actions">
              <a className="button button-primary button-large" href={discordTicketUrl} target="_blank" rel="noreferrer">Contact sales <ArrowUpRight size={15} aria-hidden="true" /></a>
              <span className="vps-availability"><span className="vps-status-dot" /> VPS plans coming soon</span>
            </div>
          </div>
          <aside className="vps-status-card" aria-label="VPS availability">
            <div className="vps-status-card-top"><span className="service-intro-icon"><Server size={19} aria-hidden="true" /></span><span>LAUNCH STATUS</span></div>
            <div className="vps-status-word">COMING<br /><span>SOON</span></div>
            <p>Pricing and resource allocations will appear here when the administrator adds real plans.</p>
            <div className="vps-status-meta"><span>Pricing</span><b>Not published</b><span>Order availability</span><b>Not open</b></div>
          </aside>
        </div>
      </section>

      <section className="vps-benefits section-space">
        <div className="page-shell">
          <div className="section-heading section-heading-left">
            <span className="section-eyebrow"><span className="eyebrow-dot" /> VPS BENEFITS</span>
            <h2>Details first. <span>No guesswork.</span></h2>
            <p>We&apos;ll only publish capacities, locations, and virtualization details after they are configured and verified.</p>
          </div>
          <div className="vps-benefit-grid">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article className="vps-benefit-card" key={title}>
                <span className="vps-benefit-icon"><Icon size={18} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="vps-note"><ShieldCheck size={17} aria-hidden="true" /><p>No VPS prices, resource sizes, or virtualization technology have been invented for this page.</p></div>
        </div>
      </section>

      <section className="vps-regions section-space">
        <div className="page-shell">
          <div className="section-heading section-heading-center">
            <span className="section-eyebrow"><span className="eyebrow-dot" /> INFRASTRUCTURE REGIONS</span>
            <h2>Know the hardware. <span>Confirm availability.</span></h2>
            <p>These are the processor and region details already advertised on the website; they are not a promise that VPS plans are currently available there.</p>
          </div>
          <div className="vps-region-grid">
            {advertisedInfrastructure.map((item, index) => (
              <article className="vps-region-card" key={item.location}>
                <div className="vps-region-index">REGION 0{index + 1}<span>{item.tag}</span></div>
                <MapPin size={17} aria-hidden="true" />
                <h3>{item.location}</h3>
                <p><Cpu size={14} aria-hidden="true" /> {item.processor}</p>
                <span className="vps-region-status">VPS availability unconfirmed</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="vps-faq section-space">
        <div className="page-shell vps-faq-layout">
          <div className="section-heading section-heading-left">
            <span className="section-eyebrow"><span className="eyebrow-dot" /> FAQ</span>
            <h2>Questions, <span>answered.</span></h2>
            <p>Need a detail that isn&apos;t listed? Ask the team directly.</p>
            <a className="text-link" href={discordTicketUrl} target="_blank" rel="noreferrer">Contact sales on Discord <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="vps-faq-list">
            {questions.map((item) => (
              <details className="vps-faq-item" key={item.question}>
                <summary><CircleHelp size={17} aria-hidden="true" />{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="vps-cta-section">
        <div className="page-shell vps-cta-panel">
          <div><span className="section-eyebrow"><span className="eyebrow-dot" /> TALK TO THE TEAM</span><h2>Need a VPS for your next project?</h2><p>Contact sales to ask about launch updates and confirmed infrastructure availability.</p></div>
          <a className="button button-primary button-large" href={discordTicketUrl} target="_blank" rel="noreferrer">Contact sales <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  )
}
