'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

export function ClientSignOut() {
  const router = useRouter()
  const [error, setError] = useState(false)
  return <div><button className="client-sign-out" type="button" onClick={async () => {
    try {
      const result = await authClient.signOut()
      if (result.error) { setError(true); return }
      router.push('/client-area/sign-in')
      router.refresh()
    } catch { setError(true) }
  }}><LogOut size={16} aria-hidden="true" /> Sign out</button>{error && <p role="alert" className="client-error">Could not sign out. Please try again.</p>}</div>
}
