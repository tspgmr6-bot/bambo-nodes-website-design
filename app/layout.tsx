import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SitePreferencesProvider } from '@/components/site-preferences'
import './globals.css'

export const metadata: Metadata = {
  title: 'BAMBO NODES — Minecraft & VPS Hosting',
  description:
    'Explore BAMBO NODES Minecraft hosting, AMD EPYC VPS plans, global locations, community rewards, and support.',
  applicationName: 'BAMBO NODES',
  generator: 'v0.app',
  openGraph: {
    title: 'BAMBO NODES — Minecraft & VPS Hosting',
    description:
      'Premium Minecraft hosting and AMD EPYC VPS plans with Delhi-based NVMe infrastructure.',
    siteName: 'BAMBO NODES',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'BAMBO NODES — Minecraft & VPS Hosting',
    description:
      'Premium Minecraft hosting and AMD EPYC VPS plans with Delhi-based NVMe infrastructure.',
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
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </SitePreferencesProvider>
      </body>
    </html>
  )
}
