import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const worlds = [
  { title: 'Build new worlds', label: 'SANDBOX', image: '/game-voxel.png' },
  { title: 'Find your adventure', label: 'OPEN WORLD', image: '/game-city.png' },
  { title: 'Survive together', label: 'MULTIPLAYER', image: '/game-survival.png' },
]

export function WorldsSection() {
  return (
    <section className="worlds-section section-space" aria-labelledby="worlds-heading">
      <div className="page-shell">
        <div className="worlds-heading"><div><span className="section-eyebrow"><span className="eyebrow-dot" /> MADE FOR YOUR NEXT ADVENTURE</span><h2 id="worlds-heading">BIG IDEAS DESERVE<br /><span>BETTER WORLDS.</span></h2></div><div><p>From your first build to your next big project, give your community a place to call home.</p><Link href="/#services">Explore available hosting <ArrowRight size={16} aria-hidden="true" /></Link></div></div>
        <div className="worlds-grid">{worlds.map((world) => <article className="world-tile" key={world.title}><Image src={world.image} alt="" fill sizes="(max-width: 580px) 80vw, 33vw" /><div><span>{world.label}</span><h3>{world.title}</h3></div></article>)}</div>
      </div>
    </section>
  )
}
