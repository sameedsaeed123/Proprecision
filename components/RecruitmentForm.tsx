'use client'

import { useEffect, useRef, useState } from 'react'
import { contact } from '@/lib/site'
import { applicationFields, availability, countries, cvMaxBytes, cvTypes, emirates, experience, industries, jobTypes, validateApplication, workModels, type Application } from '@/lib/recruitment'
import { Icon } from './Icon'

type Key = keyof Application
const labels: Record<Key, string> = { name: 'Full name', email: 'Email', phone: 'Mobile / WhatsApp', nationality: 'Nationality', country: 'Country', state: 'State / Emirate', city: 'City', zip: 'Zip / Postal code', position: 'Position applying for', industry: 'Industry', workModel: 'Work model', experience: 'Total experience', availability: 'Available to start', jobType: 'Job location', salary: 'Expected salary', passport: 'Valid passport', message: 'Cover note', consent: 'Consent', cv: 'CV / Resume' }
const blank = Object.fromEntries([...applicationFields, 'cv'].map(k => [k, ''])) as Application
const draftKey = 'slingshot-application'

export function RecruitmentForm({ position = '', jobType = '' }: { position?: string; jobType?: string }) {
  const [a, setA] = useState<Application>({ ...blank, position, jobType, country: 'United Arab Emirates' })
  const [file, setFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<Partial<Application>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [failure, setFailure] = useState('')
  const summary = useRef<HTMLDivElement>(null)
  const uae = a.country === 'United Arab Emirates'

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(draftKey) ?? 'null')
    if (saved) setA(d => ({ ...d, ...saved, ...(position ? { position } : {}), ...(jobType ? { jobType } : {}), cv: '', consent: '' }))
  }, [position, jobType])

  useEffect(() => {
    if (status === 'sent') return
    const t = setTimeout(() => localStorage.setItem(draftKey, JSON.stringify({ ...a, cv: '', consent: '' })), 400)
    return () => clearTimeout(t)
  }, [a, status])

  const blur = (k: Key) => () => { if (a[k].trim()) setErrors(e => ({ ...e, [k]: validateApplication(a)[k] })) }

  const update = (k: Key, v: string) => {
    const next = { ...a, [k]: v, ...(k === 'country' ? { state: '' } : {}) }
    setA(next)
    if (errors[k]) setErrors({ ...errors, [k]: validateApplication(next)[k] })
  }
  const on = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => update(k, e.target.value)

  const pickCv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null
    setFile(f)
    setA({ ...a, cv: f?.name ?? '' })
    setErrors({ ...errors, cv: cvError(f) })
  }
  const cvError = (f: File | null) => !f ? 'Attach your CV as a PDF or Word file.' : !cvTypes.some(t => f.name.toLowerCase().endsWith(t)) ? 'Attach your CV as a PDF or Word file (.pdf, .doc or .docx).' : f.size > cvMaxBytes ? 'Your CV is larger than 4 MB. Save a smaller copy and attach it again.' : undefined

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next = validateApplication(a)
    const cv = cvError(file)
    if (cv) next.cv = cv
    setErrors(next)
    if (Object.keys(next).length) {
      setStatus('idle')
      requestAnimationFrame(() => summary.current?.focus())
      return
    }
    setStatus('sending')
    const body = new FormData(e.currentTarget)
    const res = await fetch('/api/apply', { method: 'POST', body, signal: AbortSignal.timeout(60000) }).catch(() => null)
    const data = await res?.json().catch(() => ({}))
    if (res?.ok) {
      localStorage.removeItem(draftKey)
      setStatus('sent')
      return requestAnimationFrame(() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
    if (data?.errors) {
      setErrors(data.errors)
      requestAnimationFrame(() => summary.current?.focus())
    }
    setFailure(data?.error ?? (data?.errors ? 'Some details need fixing. Check the highlighted fields.' : res ? 'We could not send your application. Please try again in a few minutes.' : 'We could not reach our server. Check your connection and try again. Your answers are saved.'))
    setStatus('failed')
  }

  if (status === 'sent') return (
    <div role="status" className="py-6 text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-gold-soft text-gold-deep"><Icon name="check" className="size-8" /></span>
      <h2 className="mt-6 font-serif text-4xl">Application received</h2>
      <p className="mx-auto mt-3 max-w-md text-muted">Thank you, {a.name.split(' ')[0]}. Our recruitment team will review your CV for {a.position} and contact you at {a.email}.</p>
      <button type="button" onClick={() => { setA({ ...blank, country: 'United Arab Emirates' }); setFile(null); setStatus('idle') }} className="btn btn-outline mt-8">Send another application</button>
    </div>
  )

  const field = 'mt-2 block min-h-12 w-full rounded-xl border border-navy/12 bg-white px-4 text-[15px] font-normal outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20 aria-[invalid=true]:border-red-600'
  const err = (k: Key) => errors[k] && <p id={`${k}-error`} className="mt-1.5 flex gap-1.5 text-sm font-normal text-red-700"><Icon name="x" className="mt-0.5 size-4 shrink-0" />{errors[k]}</p>
  const a11y = (k: Key) => ({ id: k, name: k, onBlur: blur(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined })
  const opt = (k: Key, hint?: string) => <>{labels[k]}{hint && <span className="font-normal text-muted"> {hint}</span>}</>
  const text = (k: Key, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string, span = '') => (
    <label className={`text-sm font-medium ${span}`}>{opt(k, hint)}
      <input className={field} value={a[k]} onChange={on(k)} {...props} {...a11y(k)} />
      {err(k)}
    </label>
  )
  const select = (k: Key, list: string[], placeholder: string, span = '') => (
    <label className={`text-sm font-medium ${span}`}>{labels[k]}
      <select className={field} value={a[k]} onChange={on(k)} {...a11y(k)}>
        <option value="">{placeholder}</option>
        {list.map(v => <option key={v}>{v}</option>)}
      </select>
      {err(k)}
    </label>
  )
  const group = (title: string, step: number, children: React.ReactNode) => (
    <fieldset className="grid gap-5 border-t border-navy/8 pt-8 first-of-type:border-0 first-of-type:pt-0 sm:grid-cols-2">
      <legend className="float-left mb-1 flex w-full items-center gap-3 sm:col-span-2">
        <span className="grid size-8 place-items-center rounded-full bg-navy text-sm font-semibold text-gold">{step}</span>
        <span className="font-serif text-2xl">{title}</span>
      </legend>
      {children}
    </fieldset>
  )
  const list = Object.keys(errors).filter(k => errors[k as Key]) as Key[]

  return (
    <form noValidate onSubmit={submit} className="grid gap-8">
      {list.length > 0 && status !== 'sending' && (
        <div ref={summary} tabIndex={-1} role="alert" className="rounded-2xl border border-red-600/30 bg-red-50 p-5 outline-none">
          <p className="font-semibold text-red-800">Fix {list.length === 1 ? 'this field' : `these ${list.length} fields`} to send your application</p>
          <ul className="mt-2 grid gap-1 text-sm">
            {list.map(k => <li key={k}><a href={`#${k}`} className="text-red-800 underline">{labels[k]}: {errors[k]}</a></li>)}
          </ul>
        </div>
      )}

      {group('Personal details', 1, <>
        {text('name', { autoComplete: 'name' })}
        {text('email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
        {text('phone', { type: 'tel', autoComplete: 'tel', placeholder: '+971 50 123 4567' })}
        {select('nationality', countries, 'Select nationality')}
        <div className="text-sm font-medium sm:col-span-2">
          <span id="passport-label">{labels.passport}</span>
          <div role="radiogroup" aria-labelledby="passport-label" aria-describedby={errors.passport ? 'passport-error' : undefined} className="mt-2 flex gap-3">
            {['Yes', 'No'].map((v, i) => (
              <label key={v} className={`flex min-h-12 flex-1 cursor-pointer items-center gap-3 rounded-xl border px-4 font-normal transition sm:flex-none sm:px-6 ${a.passport === v ? 'border-gold bg-gold-soft/50' : 'border-navy/12 bg-white hover:border-navy/30'}`}>
                <input type="radio" name="passport" value={v} checked={a.passport === v} onChange={on('passport')} id={i ? undefined : 'passport'} className="size-4" />{v}
              </label>
            ))}
          </div>
          {err('passport')}
        </div>
      </>)}

      {group('Current location', 2, <>
        {select('country', countries, 'Select country')}
        {uae ? select('state', emirates, 'Select emirate') : text('state', { autoComplete: 'address-level1' }, '(optional)')}
        {text('city', { autoComplete: 'address-level2' })}
        {text('zip', { autoComplete: 'postal-code' }, '(optional)')}
      </>)}

      {group('Job preferences', 3, <>
        {text('position', { placeholder: 'e.g. HVAC Technician' }, undefined, 'sm:col-span-2')}
        {select('industry', industries, 'Select industry')}
        {select('workModel', workModels, 'Select work model')}
        {select('jobType', jobTypes, 'Select job location')}
        {select('experience', experience, 'Select experience')}
        {select('availability', availability, 'Select start date')}
        {text('salary', { placeholder: 'e.g. AED 3,500 per month' }, '(optional)')}
      </>)}

      {group('CV and cover note', 4, <>
        <div className="text-sm font-medium sm:col-span-2">
          <span>{labels.cv}</span>
          <label htmlFor="cv" className={`mt-2 flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition focus-within:border-gold focus-within:ring-4 focus-within:ring-gold/20 ${errors.cv ? 'border-red-600 bg-red-50/50' : file ? 'border-gold bg-gold-soft/30' : 'border-navy/15 bg-ivory hover:border-gold'}`}>
            <Icon name={file ? 'check' : 'arrow'} className={`size-6 text-gold-deep ${file ? '' : '-rotate-90'}`} />
            <span className="font-semibold">{file ? file.name : 'Choose your CV'}</span>
            <span className="font-normal text-muted">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB · tap to replace` : 'PDF, DOC or DOCX, up to 4 MB'}</span>
            <input id="cv" name="cv" type="file" accept={cvTypes.join(',')} onChange={pickCv} aria-invalid={!!errors.cv} aria-describedby={errors.cv ? 'cv-error' : undefined} className="sr-only" />
          </label>
          {err('cv')}
        </div>
        <label className="text-sm font-medium sm:col-span-2">{opt('message', '(optional)')}
          <textarea rows={4} className={`${field} py-3`} value={a.message} onChange={on('message')} placeholder="Tell us about your experience, certificates or anything our team should know." {...a11y('message')} />
          {err('message')}
        </label>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer gap-3 text-sm text-muted">
            <input type="checkbox" name="consent" value="yes" checked={a.consent === 'yes'} onChange={e => update('consent', e.target.checked ? 'yes' : '')} id="consent" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-error' : undefined} className="mt-0.5 size-5 shrink-0" />
            I agree that Slingshot Consultancy may store my details and CV and share them with employers for this and similar roles.
          </label>
          {err('consent')}
        </div>
      </>)}

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-col gap-3 border-t border-navy/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === 'sending'} className="btn btn-gold w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
          {status === 'sending' ? <><span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-navy/30 border-t-navy" />Sending application</> : <>Send application<Icon name="arrow" className="size-5" /></>}
        </button>
        <p aria-live="polite" className={`text-sm ${status === 'failed' ? 'text-red-700' : 'text-muted'}`}>{status === 'failed' ? failure : `Questions? Call ${contact.phone}`}</p>
      </div>
    </form>
  )
}
