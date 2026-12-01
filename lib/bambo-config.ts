export const announcementText =
  process.env.NEXT_PUBLIC_ANNOUNCEMENT_TEXT?.trim() || 'BAMBO NODES — POWER YOUR WORLD WITHOUT LIMITS.'

export const discordTicketUrl =
  'https://discord.com/channels/1405753051742208020/1576252565979212162'

export const orderUrls = {
  amd: process.env.NEXT_PUBLIC_AMD_ORDER_URL || discordTicketUrl,
  performance: process.env.NEXT_PUBLIC_PERFORMANCE_ORDER_URL || discordTicketUrl,
  vps: process.env.NEXT_PUBLIC_VPS_ORDER_URL || discordTicketUrl,
  rewards: process.env.NEXT_PUBLIC_REWARDS_URL || discordTicketUrl,
  clientArea: process.env.NEXT_PUBLIC_CLIENT_AREA_URL || discordTicketUrl,
  discord: process.env.NEXT_PUBLIC_DISCORD_URL || discordTicketUrl,
}

export function getPlanOrderUrl(variant: 'amd' | 'performance' | 'vps', planName: string) {
  const url = new URL(orderUrls[variant])
  url.searchParams.set('plan', planName)
  return url.toString()
}

export type HostingPlan = {
  name: string
  ram: string
  cpu: string
  storage: string
  priceInr: number
  popular?: boolean
}

export const amdPlans: HostingPlan[] = [
  { name: 'AMD — 8', ram: '8GB', cpu: '2 vCores', storage: '40GB NVMe SSD', priceInr: 340 },
  { name: 'AMD — 16', ram: '16GB', cpu: '4 vCores', storage: '80GB NVMe SSD', priceInr: 850 },
  { name: 'AMD — 32', ram: '32GB', cpu: '8 vCores', storage: '160GB NVMe SSD', priceInr: 1300, popular: true },
  { name: 'AMD — 48', ram: '48GB', cpu: '12 vCores', storage: '200GB NVMe SSD', priceInr: 1800 },
  { name: 'AMD — 64', ram: '64GB', cpu: '16 vCores', storage: '256GB NVMe SSD', priceInr: 2600 },
]

export const vpsPlans: HostingPlan[] = [
  { name: 'AMD VPS — 8', ram: '8GB DDR4', cpu: '2 vCores', storage: '40GB NVMe SSD', priceInr: 340 },
  { name: 'AMD VPS — 16', ram: '16GB DDR4', cpu: '4 vCores', storage: '80GB NVMe SSD', priceInr: 850 },
  { name: 'AMD VPS — 32', ram: '32GB DDR4', cpu: '8 vCores', storage: '160GB NVMe SSD', priceInr: 1300 },
  { name: 'AMD VPS — 48', ram: '48GB DDR4', cpu: '12 vCores', storage: '200GB NVMe SSD', priceInr: 1800 },
  { name: 'AMD VPS — 64', ram: '64GB DDR4', cpu: '16 vCores', storage: '256GB NVMe SSD', priceInr: 2600 },
]

export const performancePlans: HostingPlan[] = [
  { name: 'Performance Dirt', ram: '2GB', cpu: '100%', storage: '10GB SSD', priceInr: 40 },
  { name: 'Performance Stone', ram: '4GB', cpu: '200%', storage: '20GB SSD', priceInr: 80 },
  { name: 'Performance Iron', ram: '8GB', cpu: '300%', storage: '30GB SSD', priceInr: 160, popular: true },
  { name: 'Performance Redstone', ram: '16GB', cpu: '400%', storage: '40GB SSD', priceInr: 320, popular: true },
  { name: 'Performance Gold', ram: '32GB', cpu: '450%', storage: '40GB SSD', priceInr: 640 },
  { name: 'Performance Emerald', ram: '48GB', cpu: '500%', storage: '50GB SSD', priceInr: 900 },
  { name: 'Performance Netherite', ram: '64GB', cpu: '700%', storage: '60GB SSD', priceInr: 1300 },
]

export const locations = [
  { country: 'India', city: 'Delhi', processor: 'AMD EPYC 7502', flag: 'india' },
  { country: 'India', city: 'Mumbai', processor: 'AMD EPYC 9', flag: 'india' },
  { country: 'United Arab Emirates', city: 'Dubai', processor: 'Intel Xeon Platinum', flag: 'uae' },
  { country: 'France', city: undefined, processor: 'AMD Ryzen 9', flag: 'france' },
] as const

export const inviteRewards = [
  { invites: '02', ram: '4GB', cpu: '100%', storage: '10GB', icon: 'blocks' },
  { invites: '04', ram: '6GB', cpu: '100%', storage: '20GB', icon: 'layers' },
  { invites: '06', ram: '8GB', cpu: '150%', storage: '30GB', icon: 'mountain' },
  { invites: '08', ram: '10GB', cpu: '200%', storage: '50GB', icon: 'medal' },
  { invites: '10', ram: '12GB', cpu: '200%', storage: '70GB', icon: 'gem' },
  { invites: '12', ram: '14GB', cpu: '250%', storage: '80GB', icon: 'sparkles' },
  { invites: '16', ram: '18GB', cpu: '300%', storage: '100GB', icon: 'box' },
  { invites: '24', ram: '26GB', cpu: '350%', storage: '150GB', icon: 'package' },
  { invites: '26', ram: '28GB', cpu: '400%', storage: '150GB', icon: 'gift' },
] as const
