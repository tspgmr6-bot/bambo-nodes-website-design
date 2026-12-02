import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { and, eq } from 'drizzle-orm'
import { ArrowRight, Headphones, Server } from 'lucide-react'
import { BamboSiteFrame } from '@/components/bambo-site'
import { ClientSignOut } from '@/components/client-sign-out'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { hostingPlans, hostingServers, orders } from '@/lib/db/schema'

export const metadata: Metadata = { title: 'Client area | BAMBO NODES', robots: { index: false, follow: false } }

export default async function ClientAreaPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/client-area/sign-in')
  const servers = await db.select({
    id: hostingServers.id, name: hostingServers.serverName, status: hostingServers.status,
    location: hostingServers.locationLabel, expiresAt: hostingServers.expiresAt,
    address: hostingServers.address, port: hostingServers.port, amount: orders.amountInr, plan: hostingPlans.displayName,
  }).from(hostingServers).leftJoin(orders, and(eq(hostingServers.orderId, orders.id), eq(orders.userId, session.user.id))).leftJoin(hostingPlans, eq(hostingServers.planId, hostingPlans.id)).where(eq(hostingServers.userId, session.user.id))

  return <BamboSiteFrame><section className="client-dashboard page-shell">
    <div className="client-dashboard-top"><div><p className="client-eyebrow">CLIENT AREA</p><h1>Welcome, {session.user.name}.</h1><p className="client-subtitle">Your hosting, all in one place.</p></div><ClientSignOut /></div>
    <div className="client-section-heading"><div><p className="client-eyebrow">YOUR SERVICES</p><h2>Servers <span>{servers.length}</span></h2></div><a href="/services">Explore hosting <ArrowRight size={15} aria-hidden="true" /></a></div>
    {servers.length === 0 ? <div className="client-empty"><span className="client-icon"><Server size={23} aria-hidden="true" /></span><h3>No servers yet</h3><p>Once a server is linked to this account, its details will appear here.</p><a className="button button-primary" href="/services">Explore our services <ArrowRight size={15} aria-hidden="true" /></a></div> : <div className="client-server-grid">{servers.map((server) => <article className="client-server" key={server.id}>
      <div className="client-server-head"><span className="client-icon"><Server size={19} aria-hidden="true" /></span><span className="client-status">{server.status}</span></div><h3>{server.name}</h3><p>{server.location || 'Location not available'}</p>
      <dl><div><dt>Plan</dt><dd>{server.plan || 'Not available'}</dd></div><div><dt>Amount paid</dt><dd>{server.amount == null ? 'Not available' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(server.amount)}</dd></div><div><dt>Expires</dt><dd>{server.expiresAt ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(server.expiresAt) : 'Not available'}</dd></div><div><dt>Address</dt><dd>{server.address ? `${server.address}${server.port ? `:${server.port}` : ''}` : 'Not available'}</dd></div></dl>
      <a className="client-support-link" href="/#support"><Headphones size={15} aria-hidden="true" /> Contact support to renew or cancel <ArrowRight size={15} aria-hidden="true" /></a>
    </article>)}</div>}
    <p className="client-dashboard-note">Need help with an existing service? <a href="/#support">Contact our support team.</a></p>
  </section></BamboSiteFrame>
}
