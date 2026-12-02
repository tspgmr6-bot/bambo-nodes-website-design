'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, LockKeyhole } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { discordTicketUrl } from '@/lib/bambo-config'

export function ClientAuthForm() {
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const result = mode === 'sign-up'
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password })
      if (result.error) {
        setError('Unable to sign in or create an account. Please check your details and try again.')
        return
      }
      router.push('/client-area')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return <div className="client-auth-card">
    <span className="client-icon"><LockKeyhole size={21} aria-hidden="true" /></span>
    <p className="client-eyebrow">YOUR BAMBO ACCOUNT</p>
    <h1>{mode === 'sign-in' ? 'Welcome back.' : 'Get started.'}</h1>
    <p className="client-subtitle">{mode === 'sign-in' ? 'Sign in to keep track of your hosting.' : 'Create an account to access your client area.'}</p>
    <div className="client-tabs" aria-label="Account options">
      <button type="button" className={mode === 'sign-in' ? 'active' : ''} aria-pressed={mode === 'sign-in'} onClick={() => { setMode('sign-in'); setError('') }}>Sign in</button>
      <button type="button" className={mode === 'sign-up' ? 'active' : ''} aria-pressed={mode === 'sign-up'} onClick={() => { setMode('sign-up'); setError('') }}>Create account</button>
    </div>
    <form onSubmit={submit} className="client-form">
      {mode === 'sign-up' && <label>Full name<input value={name} onChange={(event) => setName(event.target.value)} required maxLength={100} autoComplete="name" /></label>}
      <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} autoComplete="email" /></label>
      <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} maxLength={128} autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'} /></label>
      {mode === 'sign-up' && <p className="client-hint">Use at least 8 characters.</p>}
      {mode === 'sign-in' && <a className="client-forgot-link" href={discordTicketUrl} target="_blank" rel="noopener noreferrer">Forgot password? Contact support</a>}
      {error && <p className="client-error" role="alert">{error}</p>}
      <button className="button button-primary client-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'sign-in' ? 'Sign in' : 'Create account'} <ArrowRight size={16} aria-hidden="true" /></button>
    </form>
  </div>
}
