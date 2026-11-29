import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BAMBO NODES — Premium Minecraft Server Hosting',
  description:
    'Power your Minecraft world with BAMBO NODES. Explore AMD EPYC hosting, performance server plans, global locations, and community-first support.',
  applicationName: 'BAMBO NODES',
  generator: 'v0.app',
  openGraph: {
    title: 'BAMBO NODES — Premium Minecraft Server Hosting',
    description:
      'Enterprise-grade hardware and reliable infrastructure for your next Minecraft community.',
    siteName: 'BAMBO NODES',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'BAMBO NODES — Premium Minecraft Server Hosting',
    description:
      'Enterprise-grade hardware and reliable infrastructure for your next Minecraft community.',
  },
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080B0A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
