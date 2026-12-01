import Image from 'next/image'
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
import { LocalizedPrice } from '@/components/site-preferences'
import { getPlanOrderUrl, vpsPlans } from '@/lib/bambo-config'

const vpsLocation = { location: 'Delhi, India', processor: 'AMD EPYC 7502', tag: 'India' }

const benefits = [
  {
    icon: Cpu,
    title: 'AMD EPYC 7502',
    text: 'Five VPS tiers with dedicated vCore allocations on the specified processor.',
  },
  {
    icon: MapPin,
    title: 'Delhi, India',
    text: 'Every listed VPS plan is assigned to the Delhi region.',
  },
  {
    icon: HardDrive,
    title: 'NVMe SSD storage',
    text: 'Plan-specific NVMe capacity ranges from 40GB to 256GB.',
  },
  {
    icon: Layers3,
    title: 'LXC virtualization',
    text: 'All five plans use LXC virtualization and include one dedicated IPv4 address.',
  },
]

const questions = [
  {
    question: 'Which VPS plans are available?',
    answer: 'Choose from 8GB, 16GB, 32GB, 48GB, and 64GB DDR4 plans, with the listed vCore, NVMe storage, and monthly INR pricing.',
  },
  {
    question: 'Where are these VPS plans hosted?',
    answer: 'All listed plans are located in Delhi, India, on AMD EPYC 7502 hardware.',
  },
  {
    question: 'What is included with each plan?',
    answer: 'Each plan includes LXC virtualization, one dedicated IPv4 address, unmetered bandwidth, and NVMe SSD storage.',
  },
  {
    question: 'Is AMD EPYC 9 also available?',
    answer: 'AMD EPYC 9 hardware is also available. The prices and resource tiers listed above are for the AMD EPYC 7502 plans.',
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
            <p>Choose a Delhi-based VPS on AMD EPYC 7502 hardware, with LXC virtualization, NVMe storage, and clear monthly pricing.</p>
            <div className="vps-hero-actions">
              <a className="button button-primary button-large" href="#vps-plans">View VPS plans <ArrowUpRight size={15} aria-hidden="true" /></a>
              <span className="vps-availability"><span className="vps-status-dot" /> VPS plans available now</span>
            </div>
          </div>
          <aside className="vps-status-card" aria-label="VPS availability">
            <div className="vps-status-art" aria-hidden="true"><Image src="/bambo-vps-rack.png" alt="" fill sizes="(max-width: 820px) 90vw, 34vw" /></div>
            <div className="vps-status-card-top"><span className="service-intro-icon"><Server size={19} aria-hidden="true" /></span><span>VPS PLANS</span></div>
            <div className="vps-status-word">PLANS<br /><span>OPEN</span></div>
            <p>Five AMD EPYC 7502 configurations with LXC virtualization and Delhi hosting.</p>
            <div className="vps-status-meta"><span>Starting price</span><b><LocalizedPrice amountInr={340} /> / month</b><span>Virtualization</span><b>LXC</b></div>
          </aside>
        </div>
      </section>

      <section className="vps-plans-section section-space" id="vps-plans">
        <div className="page-shell">
          <div className="section-meta-row">
            <div className="section-heading section-heading-left">
              <span className="section-eyebrow"><span className="eyebrow-dot" /> AMD EPYC 7502 · DELHI</span>
              <h2>Choose your <span>VPS plan.</span></h2>
              <p>All plans include LXC virtualization, one dedicated IPv4 address, unmetered bandwidth, and NVMe SSD storage.</p>
            </div>
            <div className="processor-note"><span className="processor-dot" /><div><small>VIRTUALIZATION</small><b>LXC</b><span>India · Delhi</span></div></div>
          </div>
          <div className="vps-plan-grid">
            {vpsPlans.map((plan) => (
              <article className="plan-card vps-plan-card" key={plan.name}>
                <div className="plan-card-top">
                  <div className="plan-icon"><Server size={18} aria-hidden="true" /></div>
                  <span className="plan-tier">AMD EPYC VPS</span>
                </div>
                <h3>{plan.name}</h3>
                <div className="plan-ram"><span>{plan.ram.split(' ')[0]}</span><small>DDR4 RAM</small></div>
                <div className="plan-specs">
                  <div><span className="spec-icon"><Cpu size={15} aria-hidden="true" /></span><span>CPU</span><b>{plan.cpu}</b></div>
                  <div><span className="spec-icon"><HardDrive size={15} aria-hidden="true" /></span><span>Storage</span><b>{plan.storage}</b></div>
                  <div><span className="spec-icon"><MapPin size={15} aria-hidden="true" /></span><span>Region</span><b>Delhi, India</b></div>
                  <div><span className="spec-icon"><Layers3 size={15} aria-hidden="true" /></span><span>Virtualization</span><b>LXC</b></div>
                </div>
                <div className="plan-price"><strong><LocalizedPrice amountInr={plan.priceInr} /></strong><span>/ month</span></div>
                <a className="button button-outline plan-button" href={getPlanOrderUrl('vps', plan.name)} target="_blank" rel="noreferrer">
                  Order now <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <p className="regional-price-note">Prices outside INR are indicative currency conversions. Confirm the final amount at the order destination.</p>
          <div className="included-strip vps-included-strip">
            <span className="included-label">EVERY VPS PLAN INCLUDES</span>
            <span><ShieldCheck size={14} aria-hidden="true" /> LXC virtualization</span>
            <span><MapPin size={14} aria-hidden="true" /> Delhi, India</span>
            <span><HardDrive size={14} aria-hidden="true" /> NVMe SSD</span>
            <span><Server size={14} aria-hidden="true" /> Dedicated IPv4</span>
            <span>Unmetered bandwidth</span>
          </div>
        </div>
      </section>

      <section className="vps-benefits section-space">
        <div className="page-shell">
          <div className="section-heading section-heading-left">
            <span className="section-eyebrow"><span className="eyebrow-dot" /> VPS BENEFITS</span>
            <h2>Resources made <span>easy to compare.</span></h2>
            <p>Compare the published processor, memory, vCore, storage, and location details for every VPS tier.</p>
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
          <div className="vps-note"><ShieldCheck size={17} aria-hidden="true" /><p>Plan prices and specifications reflect the details provided for BAMBO NODES VPS hosting. Non-INR prices are estimates converted for display.</p></div>
        </div>
      </section>

      <section className="vps-regions section-space">
        <div className="page-shell">
          <div className="section-heading section-heading-center">
            <span className="section-eyebrow"><span className="eyebrow-dot" /> INFRASTRUCTURE REGIONS</span>
            <h2>Delhi-based <span>AMD EPYC power.</span></h2>
            <p>All listed VPS plans are located in Delhi, India, and run on AMD EPYC 7502 hardware.</p>
          </div>
          <div className="vps-region-grid">
            {[vpsLocation].map((item, index) => (
              <article className="vps-region-card" key={item.location}>
                <div className="vps-region-index">REGION 0{index + 1}<span>{item.tag}</span></div>
                <MapPin size={17} aria-hidden="true" />
                <h3>{item.location}</h3>
                <p><Cpu size={14} aria-hidden="true" /> {item.processor}</p>
                <span className="vps-region-status">Available with listed plans</span>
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
            <p>Ready to compare resources and select your configuration?</p>
            <a className="text-link" href="#vps-plans">Browse VPS plans <ArrowRight size={15} aria-hidden="true" /></a>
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
          <div><span className="section-eyebrow"><span className="eyebrow-dot" /> READY TO ORDER?</span><h2>Pick the resources you need.</h2><p>Choose an AMD EPYC VPS configuration and continue to the configured order destination.</p></div>
          <a className="button button-primary button-large" href="#vps-plans">Order now <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  )
}
