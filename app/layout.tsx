import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SitePreferencesProvider } from '@/components/site-preferences'
import { MusicBar } from '@/components/music-bar'
import './globals.css'

export const metadata: Metadata = {
  title: 'BAMBO NODES — Minecraft & VPS Hosting',
  description:
    'Premium Minecraft server and VPS hosting from BAMBO NODES, powered by enterprise-grade infrastructure and community-focused support.',
  applicationName: 'BAMBO NODES',
  generator: 'v0.app',
  openGraph: {
    title: 'BAMBO NODES — Minecraft & VPS Hosting',
    description:
      'Premium Minecraft server and VPS hosting powered by enterprise-grade infrastructure and community-focused support.',
    siteName: 'BAMBO NODES',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'BAMBO NODES — Minecraft & VPS Hosting',
    description:
      'Premium Minecraft server and VPS hosting powered by enterprise-grade infrastructure and community-focused support.',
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
        <SitePreferencesProvider>
          <MusicBar />
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </SitePreferencesProvider>
      </body>
    </html>
  )
}
