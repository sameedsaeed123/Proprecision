'use client'

import { useState } from 'react'
import { contact } from '@/lib/site'
import { Icon } from './Icon'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'sent'>('idle')

  return (
    <form
      noValidate
      className="mt-4"
      onSubmit={e => {
        e.preventDefault()
        if (!/^\S+@\S+\.\S+$/.test(email)) return setState('error')
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please subscribe ${email} to the Slingshot Consultancy newsletter.`)}`
        setState('sent')
      }}
    >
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
        <button type="submit" className="btn btn-gold min-h-11 px-4" aria-label="Subscribe">
          <Icon name="arrow" className="size-5" />
        </button>
      </div>
      <p id="newsletter-msg" aria-live="polite" className={`mt-2 min-h-5 text-sm ${state === 'error' ? 'text-red-300' : 'text-white/60'}`}>
        {state === 'error' ? 'Enter a valid email address.' : state === 'sent' ? 'Your email app opened with the request. Press send to subscribe.' : ''}
      </p>
    </form>
  )
}
