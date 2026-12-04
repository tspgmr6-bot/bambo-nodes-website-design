import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, Cpu, DatabaseBackup, Gauge, Globe2, HardDrive, Headphones, LockKeyhole, MapPin, Network, Server, ShieldCheck, SlidersHorizontal, Sparkles, Zap } from 'lucide-react'
import { locations, orderUrls } from '@/lib/bambo-config'

const highlights = [
  { icon: Zap, title: 'Instant Setup', text: 'Get started faster' },
  { icon: ShieldCheck, title: 'DDoS Protection', text: 'Built with security in mind' },
  { icon: Gauge, title: '99.9% Uptime', text: 'Made to stay online' },
  { icon: Headphones, title: '24/7 Support', text: 'We are here for you' },
]

const features = [
  { icon: Cpu, title: 'High Performance', text: 'Powerful AMD infrastructure for your worlds and workloads.' },
  { icon: Zap, title: 'Low Latency', text: 'Regional infrastructure designed to bring you closer to your community.' },
  { icon: LockKeyhole, title: 'Advanced Security', text: 'Infrastructure built with protection and reliability in mind.' },
  { icon: DatabaseBackup, title: 'Automatic Backups', text: 'Ask our team about backup options available for your plan.' },
  { icon: SlidersHorizontal, title: 'Full Control Panel', text: 'Manage your hosting experience with tools designed for control.' },
  { icon: Boxes, title: 'Resource Scaling', text: 'Explore a range of configurations as your project grows.' },
  { icon: Network, title: 'Global Network', text: 'Choose from our listed infrastructure regions around the world.' },
]

export function PremiumHome() {
  return (
    <>
      <section className="premium-hero" id="home">
        <div className="premium-hero-image" aria-hidden="true" />
        <div className="page-shell premium-hero-inner">
          <div className="premium-hero-copy">
            <span className="premium-eyebrow"><span /> PREMIUM GAME &amp; VPS HOSTING</span>
            <h1>Power Your World.<br /><em>Host Without Limits.</em></h1>
            <p>Experience next-generation hosting powered by high-performance infrastructure, reliable uptime, and powerful control panels.</p>
            <div className="premium-actions">
              <Link className="button button-primary button-large" href="/#services">Get Started <ArrowRight size={16} /></Link>
              <Link className="button button-secondary button-large" href="/#services">Explore Services <ArrowDown size={16} /></Link>
            </div>
            <div className="premium-hero-foot"><span className="premium-line" /> BUILT FOR THE WORLDS YOU CREATE</div>
          </div>
          <div className="premium-highlight-grid" aria-label="Hosting highlights">
            {highlights.map(({ icon: Icon, title, text }) => <div className="premium-highlight" key={title}><Icon size={20} aria-hidden="true" /><div><strong>{title}</strong><span>{text}</span></div></div>)}
          </div>
        </div>
        <div className="premium-hero-bottom page-shell"><span>PERFORMANCE MEETS POSSIBILITY</span><a href="#features">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div>
      </section>

      <section className="premium-section premium-features" id="features">
        <div className="page-shell">
          <div className="premium-section-heading"><span className="premium-eyebrow"><span /> THE BAMBO ADVANTAGE</span><h2>Advanced <em>Features</em></h2><p>Everything you need for professional hosting.</p></div>
          <div className="premium-feature-grid">{features.map(({ icon: Icon, title, text }) => <article className="premium-feature" key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
          <p className="premium-feature-note">Features and availability may vary by plan. Contact our team for details.</p>
        </div>
      </section>

      <section className="premium-section premium-services" id="services">
        <div className="page-shell">
          <div className="premium-section-heading"><span className="premium-eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</span><h2>Built for <em>what&apos;s next.</em></h2><p>Two powerful ways to bring your ideas online.</p></div>
          <div className="premium-service-grid">
            <article className="premium-service premium-service-minecraft"><div className="premium-service-content"><span className="premium-service-label"><Boxes size={15} /> MINECRAFT HOSTING</span><h3>Your world.<br />Your rules.</h3><p>Give your community a home with performance built for the worlds you imagine.</p><Link href="/minecraft-hosting">Explore Minecraft hosting <ArrowUpRight size={16} /></Link></div></article>
            <article className="premium-service premium-service-vps"><div className="premium-service-content"><span className="premium-service-label"><Server size={15} /> VPS HOSTING</span><h3>More power.<br />More possibility.</h3><p>Flexible virtual servers with AMD EPYC hardware and fast NVMe storage.</p><Link href="/vps-hosting">Explore VPS hosting <ArrowUpRight size={16} /></Link></div></article>
          </div>
        </div>
      </section>

      <section className="premium-section premium-global" id="locations">
        <div className="page-shell premium-global-layout"><div className="premium-global-copy"><span className="premium-eyebrow"><span /> OUR INFRASTRUCTURE</span><h2>Global Presence,<br /><em>Local Performance.</em></h2><p>Our infrastructure is designed to provide reliable connectivity and optimized performance for players and developers around the world.</p><div className="premium-location-list">{locations.map((location) => <div className="premium-location" key={`${location.country}-${location.city}`}><MapPin size={17} aria-hidden="true" /><div><strong>{location.city ? `${location.city}, ${location.country}` : location.country}</strong><span>{location.processor}</span></div></div>)}</div><small>Regional plan availability can vary. Contact our team for current options.</small></div><div className="premium-globe"><Image src="/network-globe-blue.png" alt="" width={800} height={800} sizes="(max-width: 800px) 90vw, 50vw" /></div></div>
      </section>
      <section className="premium-about" id="about"><div className="page-shell premium-about-inner"><div><span className="premium-eyebrow"><span /> ABOUT BAMBO NODES</span><h2>Built for your <em>next world.</em></h2><p>Dependable infrastructure and community-first support for creators, players, and the projects that bring them together.</p></div><a className="button button-secondary button-large" href={orderUrls.discord} target="_blank" rel="noreferrer">Meet our community <ArrowUpRight size={16} /></a></div></section>
      <section className="premium-support" id="support"><div className="page-shell premium-support-inner"><div><span className="premium-eyebrow"><span /> HERE WHEN YOU NEED US</span><h2>Let&apos;s build something <em>great.</em></h2><p>Have a question? Our team is ready to help.</p></div><a className="button button-primary button-large" href={orderUrls.discord} target="_blank" rel="noreferrer">Talk to our team <ArrowUpRight size={16} /></a></div></section>
    </>
  )
}
