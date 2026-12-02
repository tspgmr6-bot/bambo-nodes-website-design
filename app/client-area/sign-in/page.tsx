import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { BamboSiteFrame } from '@/components/bambo-site'
import { ClientAuthForm } from '@/components/client-auth-form'
import { auth } from '@/lib/auth'

export const metadata: Metadata = { title: 'Client sign in | BAMBO NODES', robots: { index: false, follow: false } }

export default async function SignInPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user) redirect('/client-area')
  return <BamboSiteFrame><section className="client-auth-wrap"><ClientAuthForm /></section></BamboSiteFrame>
}
