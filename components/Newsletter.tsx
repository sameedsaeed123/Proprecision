'use client'

import { useState } from 'react'
import { Icon } from './Icon'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'sending' | 'sent' | 'failed'>('idle')
  const [failure, setFailure] = useState('')

  return (
    <form
      noValidate
      className="mt-4"
      onSubmit={async e => {
        e.preventDefault()
        if (!/^\S+@\S+\.\S+$/.test(email)) return setState('error')
        setState('sending')
        const res = await fetch('/api/newsletter', { method: 'POST', signal: AbortSignal.timeout(30000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, website: new FormData(e.currentTarget).get('website') }) }).catch(() => null)
        if (res?.ok) {
          setEmail('')
          return setState('sent')
        }
        setFailure((await res?.json().catch(() => null))?.error ?? 'We could not subscribe you. Check your connection and try again.')
        setState('failed')
      }}
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="flex max-w-md gap-2 rounded-xl bg-white/8 p-1.5 ring-1 ring-white/15 focus-within:ring-gold">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            setState('idle')
          }}
          placeholder="you@email.com"
          aria-invalid={state === 'error'}
          aria-describedby="newsletter-msg"
          className="min-h-11 w-full bg-transparent px-3 text-[15px] text-white outline-none placeholder:text-white/40"
        />
        <button type="submit" disabled={state === 'sending'} className="btn btn-gold min-h-11 px-4 disabled:cursor-wait disabled:opacity-70" aria-label="Subscribe">
          {state === 'sending' ? <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-navy/30 border-t-navy" /> : <Icon name="arrow" className="size-5" />}
        </button>
      </div>
      <p id="newsletter-msg" aria-live="polite" className={`mt-2 min-h-5 text-sm ${state === 'error' || state === 'failed' ? 'text-red-300' : 'text-white/60'}`}>
        {state === 'error' ? 'Enter a valid email address.' : state === 'failed' ? failure : state === 'sent' ? 'Thank you. You are subscribed.' : state === 'sending' ? 'Subscribing…' : ''}
      </p>
    </form>
  )
}
