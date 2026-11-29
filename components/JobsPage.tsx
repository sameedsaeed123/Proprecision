import Link from 'next/link'
import { jobs } from '@/lib/jobs'
import { careers } from '@/lib/site'
import { JobBoard } from './JobBoard'
import { CtaBand, PageHero } from './Sections'

export function JobsPage({ type, title, image }: { type: 'domestic' | 'international'; title: string; image: string }) {
  const list = jobs.filter(j => j.type === type)
  return (
    <>
      <PageHero kind="article" eyebrow={`${list.length} open positions`} title={title} lede={type === 'domestic' ? 'Current openings in the UAE, with salary, hours and requirements for each role.' : 'Current openings across Europe, with salary, benefits and visa processing time for each role.'} image={image} crumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }, { label: title }]} meta={[{ label: 'Openings', value: String(list.length) }, { label: 'Countries', value: String(new Set(list.map(j => j.fields.Recruitment).filter(Boolean)).size || 1) }, { label: 'Office', value: 'Al Garhoud, Dubai' }]} />
      <section className="wrap py-16 lg:py-24">
        <nav aria-label="Job type" className="mb-8 flex gap-2">
          {careers.map(c => (
            <Link key={c.href} href={c.href} aria-current={c.href === `/${type}-jobs` ? 'page' : undefined} className={`flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition ${c.href === `/${type}-jobs` ? 'bg-gold text-navy' : 'bg-white ring-1 ring-navy/10 hover:ring-navy/30'}`}>
              {c.label}
            </Link>
          ))}
        </nav>
        <JobBoard jobs={list} />
      </section>
      <CtaBand title="Can’t find your role?" button="Send us your CV" />
    </>
  )
}
