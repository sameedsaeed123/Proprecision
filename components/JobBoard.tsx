'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Job } from '@/lib/types'
import { Icon, type IconName } from './Icon'

const meta: [string, IconName][] = [['Age Limit', 'user'], ['Working Hours', 'clock'], ['Basic Salary', 'wallet'], ['Nationality', 'flag']]
const details = ['Probation Period', 'Requirements', 'Benefits', 'Visa Processing Time', 'Additional Info']

export function JobBoard({ jobs }: { jobs: Job[] }) {
  const [q, setQ] = useState('')
  const [place, setPlace] = useState('All')
  const places = useMemo(() => ['All', ...new Set(jobs.map(j => j.fields.Recruitment).filter(Boolean))], [jobs])
  const shown = jobs.filter(j => (place === 'All' || j.fields.Recruitment === place) && (j.title + ' ' + Object.values(j.fields).join(' ')).toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 ring-1 ring-navy/8 sm:p-5">
        <label className="relative block">
          <span className="sr-only">Search jobs</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by role, salary or nationality" className="min-h-13 w-full rounded-xl bg-ivory pl-12 pr-4 text-[15px] outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-gold" />
        </label>
        {places.length > 2 && (
          <div role="group" aria-label="Filter by country" className="flex flex-wrap gap-2">
            {places.map(p => (
              <button key={p} type="button" aria-pressed={place === p} onClick={() => setPlace(p)} className={`min-h-11 rounded-full px-5 text-sm font-medium transition ${place === p ? 'bg-navy text-white' : 'bg-ivory hover:bg-sand'}`}>
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      <p aria-live="polite" className="mt-8 text-sm text-muted">{shown.length} {shown.length === 1 ? 'job' : 'jobs'} found</p>

      <ul className="mt-4 grid gap-4 lg:grid-cols-2">
        {shown.map((j, i) => (
          <li key={j.title + i} className="lift flex flex-col rounded-2xl bg-white p-7 ring-1 ring-navy/8 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 className="display text-[2.2rem] leading-none">{j.title}</h2>
              {j.fields.Recruitment && <span className="shrink-0 rounded-full bg-gold-soft px-3 py-1.5 text-xs font-semibold text-gold-deep"><Icon name="pin" className="mr-1 inline size-3.5 -translate-y-px" />{j.fields.Recruitment}</span>}
            </div>
            <dl className="mt-6 grid gap-3 rounded-xl bg-ivory p-4 sm:grid-cols-2">
              {meta.filter(([k]) => j.fields[k]).map(([k, icon]) => (
                <div key={k} className="flex gap-3">
                  <Icon name={icon} className="mt-0.5 size-5 shrink-0 text-gold-deep" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted">{k}</dt>
                    <dd className="text-[15px] font-medium">{j.fields[k]}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <dl className="mt-5 grid gap-3 text-[15px]">
              {details.filter(k => j.fields[k]).map(k => (
                <div key={k}>
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-muted">{j.fields[k]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-7">
              <Link href={`/apply-job?job=${encodeURIComponent(j.title)}${j.fields.Recruitment ? `&country=${encodeURIComponent(j.fields.Recruitment)}` : ''}`} className="btn btn-gold">
                Apply now<Icon name="arrow" className="size-5" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <div className="mt-6 rounded-2xl bg-white p-10 text-center ring-1 ring-navy/8">
          <p className="font-serif text-3xl">No jobs match that search</p>
          <button type="button" onClick={() => { setQ(''); setPlace('All') }} className="btn btn-outline mt-6">Clear filters</button>
        </div>
      )}
    </div>
  )
}
