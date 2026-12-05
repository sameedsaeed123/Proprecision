'use client'

import { useState } from 'react'
import { contact, programs, sectors, visas } from '@/lib/site'

type Fields = { name: string; email: string; phone: string; service: string; message: string }
const services = [...visas.map(v => `${v.label} visa & immigration`), ...sectors.map(s => `Recruitment: ${s.label}`), ...programs.map(p => p.label), 'Job application', 'Something else']

export function ContactForm({ service = '', message = '', submitLabel = 'Send message' }: { service?: string; message?: string; submitLabel?: string }) {
  const [f, setF] = useState<Fields>({ name: '', email: '', phone: '', service, message })
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [failure, setFailure] = useState('')

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF({ ...f, [k]: e.target.value })
    setErrors({ ...errors, [k]: undefined })
    if (status !== 'sending') setStatus('idle')
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next: Partial<Fields> = {}
    if (f.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) next.email = 'Enter a valid email address.'
    if (f.phone && !/^[+\d][\d\s()-]{6,}$/.test(f.phone)) next.phone = 'Enter a valid phone number.'
    if (!f.service) next.service = 'Choose a service.'
    if (f.message.trim().length < 10) next.message = 'Tell us a little more (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length) return
    setStatus('sending')
    const res = await fetch('/api/contact', { method: 'POST', signal: AbortSignal.timeout(60000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, website: new FormData(e.currentTarget as HTMLFormElement).get('website') }) }).catch(() => null)
    const data = await res?.json().catch(() => ({}))
    if (res?.ok) {
      setF({ name: '', email: '', phone: '', service, message: '' })
      return setStatus('sent')
    }
    setFailure(data?.error ?? 'We could not send your message. Check your connection and try again.')
    setStatus('failed')
  }

  const field = 'mt-2 block min-h-12 w-full rounded-xl border border-navy/12 bg-white px-4 text-[15px] outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20 aria-[invalid=true]:border-red-500'
  const err = (k: keyof Fields) => errors[k] && <p id={`${k}-error`} className="mt-1.5 text-sm text-red-600">{errors[k]}</p>
  const a11y = (k: keyof Fields) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined })

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-medium">Full name
        <input className={field} value={f.name} onChange={set('name')} autoComplete="name" {...a11y('name')} />
        {err('name')}
      </label>
      <label className="text-sm font-medium">Email
        <input type="email" className={field} value={f.email} onChange={set('email')} autoComplete="email" {...a11y('email')} />
        {err('email')}
      </label>
      <label className="text-sm font-medium">Phone <span className="font-normal text-muted">(optional)</span>
        <input type="tel" className={field} value={f.phone} onChange={set('phone')} autoComplete="tel" {...a11y('phone')} />
        {err('phone')}
      </label>
      <label className="text-sm font-medium">Service
        <select className={field} value={f.service} onChange={set('service')} {...a11y('service')}>
          <option value="">Choose a service</option>
          {(services.includes(service) || !service ? services : [service, ...services]).map(s => <option key={s}>{s}</option>)}
        </select>
        {err('service')}
      </label>
      <label className="text-sm font-medium sm:col-span-2">Message
        <textarea rows={5} className={`${field} py-3`} value={f.message} onChange={set('message')} {...a11y('message')} />
        {err('message')}
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={status === 'sending'} className="btn btn-gold w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">{status === 'sending' ? 'Sending…' : submitLabel}</button>
        <p aria-live="polite" className={`text-sm ${status === 'failed' ? 'text-red-700' : 'text-muted'}`}>{status === 'sent' ? 'Thank you. Your message reached our team and we will reply soon.' : status === 'failed' ? failure : `Or call us on ${contact.phone}`}</p>
      </div>
    </form>
  )
}
