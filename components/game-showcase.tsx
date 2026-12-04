import Image from 'next/image'

const worlds = [
  { name: 'Minecraft', detail: 'BUILD YOUR WORLD', image: '/game-voxel.png' },
  { name: 'GTA', detail: 'OPEN WORLD', image: '/game-city.png' },
  { name: 'Palworld', detail: 'ADVENTURE TOGETHER', image: '/game-fantasy.png' },
  { name: 'Rust', detail: 'SURVIVE TOGETHER', image: '/game-survival.png' },
  { name: 'VPS', detail: 'BUILD WITHOUT LIMITS', image: '/bambo-vps-rack.png' },
]

export function GameShowcase() {
  return (
    <div className="game-showcase" aria-label="Worlds and workloads that inspire us">
      <div className="game-showcase-heading"><span><i /> YOUR WORLD, YOUR WAY</span><span>MADE FOR MORE</span></div>
      <div className="game-showcase-window">
        <div className="game-showcase-track">
          {[...worlds, ...worlds].map((world, index) => (
            <div className="game-showcase-card" key={`${world.name}-${index}`} aria-hidden={index >= worlds.length || undefined}>
              <Image src={world.image} alt="" fill sizes="210px" className="game-showcase-image" />
              <div className="game-showcase-label"><small>{world.detail}</small><strong>{world.name}</strong></div>
            </div>
          ))}
        </div>
      </div>
      <div className="game-showcase-footer"><span><i /> POWERED BY BAMBO NODES</span><span>YOUR NEXT ADVENTURE AWAITS</span></div>
    </div>
  )
}
