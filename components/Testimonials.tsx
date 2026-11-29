'use client'

import { useState } from 'react'
import { testimonials } from '@/lib/site'
import { Icon } from './Icon'

export function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length)

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
      <figure key={i} className="animate-rise" aria-live="polite">
        <Icon name="quote" className="size-12 text-gold" />
        <blockquote className="display mt-6 max-w-4xl text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.08] text-white">{t.quote}</blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-full bg-gold font-semibold text-navy">{t.name.split(' ').map(w => w[0]).join('')}</span>
          <span>
            <span className="block font-semibold text-white">{t.name}</span>
            <span className="block text-sm text-white/60">{t.role}</span>
          </span>
        </figcaption>
      </figure>
      <div className="flex items-center gap-3">
        <span className="mr-2 text-sm tabular-nums text-white/60">{String(i + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
        <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full text-white ring-1 ring-white/25 transition hover:bg-white/10 active:scale-95">
          <Icon name="left" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full bg-gold text-navy transition hover:bg-gold-bright active:scale-95">
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  )
}
