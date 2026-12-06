import Image from 'next/image'
import Link from 'next/link'
import { HeroVideo } from '@/components/HeroVideo'
import { Icon } from '@/components/Icon'
import { CtaBand, Faq } from '@/components/Sections'
import { Panel, StickySplit } from '@/components/StickySplit'
import { Testimonials } from '@/components/Testimonials'
import { careers, media, reasons, sectors, steps } from '@/lib/site'

const paths = [
  { title: 'Hire skilled people', text: 'Domestic and overseas manpower for engineering, construction, oil and gas, hospitality and health care.', image: media.businesses, href: '/domestic-and-overseas-recruitment/engineering-works', cta: 'Hire with us' },
  { title: 'Find work overseas', text: 'International job offers with salary, benefits and visa processing time for each role.', image: media.professionals, href: '/international-jobs', cta: 'Browse overseas jobs' },
  { title: 'Find work in the UAE', text: 'Domestic openings with salary, working hours and requirements, ready to apply for today.', image: media.construction, href: '/domestic-jobs', cta: 'Browse UAE jobs' },
]

const seeker = [
  { title: 'International jobs', text: 'Openings overseas with salary, benefits and visa processing time listed for each role.', icon: 'globe', href: '/international-jobs' },
  { title: 'Domestic jobs', text: 'Openings across the UAE with salary, working hours and requirements for each role.', icon: 'briefcase', href: '/domestic-jobs' },
  { title: 'Send your CV', text: 'Can’t see the right role? Send your CV and our recruiters will contact you when a matching job opens.', icon: 'user', href: '/apply-job' },
] as const

const featured = ['engineering-works', 'hospitality', 'health-care'].map(slug => sectors.find(s => s.href.endsWith(slug))!)

const h2 = 'display text-[clamp(2.6rem,5vw,4.25rem)] [text-wrap:balance]'

export default function Home() {
  return (
    <>
      <section className="px-2 pt-2 sm:px-4 sm:pt-4">
        <div className="relative isolate flex min-h-[calc(100svh-12.5rem)] items-end overflow-hidden rounded-[14px] bg-navy sm:min-h-[calc(100svh-8.5rem)] sm:items-center lg:min-h-[44rem]">
          <HeroVideo src={media.heroVideo} mobileSrc={media.heroVideoMobile} poster={media.heroPoster} fallback={media.heroPoster} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/5 sm:bg-none sm:bg-[radial-gradient(ellipse_at_center,rgb(10_15_28/0.25),rgb(10_15_28/0.7))]" />
          <div className="wrap relative pb-9 pt-28 sm:py-24 sm:text-center">
            <h1 className="display animate-rise max-w-5xl text-[clamp(3.4rem,14vw,6rem)] leading-[0.92] text-white [text-wrap:balance] sm:mx-auto">
              Recruitment & manpower, <em className="text-gold">from Dubai</em>
            </h1>
            <p className="animate-rise mt-5 text-[17px] leading-snug text-white/85 [animation-delay:150ms] sm:hidden">
              Skilled people for employers in the UAE and overseas.
            </p>
            <p className="animate-rise mx-auto mt-7 hidden max-w-2xl text-lg leading-relaxed text-white/90 [animation-delay:150ms] sm:block">
              We connect employers with skilled, semi-skilled and professional staff, and help job seekers find real roles in the UAE and abroad.
            </p>
            <div className="animate-rise mt-8 flex flex-col justify-center gap-3 [animation-delay:300ms] sm:mt-10 sm:flex-row">
              <Link href="/apply-job" className="btn btn-gold min-h-14 w-full text-base sm:w-auto">Get hired<Icon name="arrow" className="size-5" /></Link>
              <Link href="/international-jobs" className="btn btn-light hidden sm:inline-flex">Browse jobs</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="paths" className="px-2 pt-2 sm:px-4 sm:pt-4">
        <h2 id="paths" className="sr-only">How we help</h2>
        <div className="grid gap-2 md:grid-cols-3 sm:gap-4">
          {paths.map(p => (
            <Link key={p.title} href={p.href} className="zoom group relative isolate flex aspect-[4/5] items-end overflow-hidden rounded-[14px] bg-navy md:aspect-[448/584]">
              <Image src={p.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
              <div className="p-7 lg:p-9">
                <h3 className="display text-[clamp(2.2rem,3.4vw,3rem)] text-white">{p.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/85">{p.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">{p.cta}<Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="sectors" aria-label="Sectors we recruit for" className="mt-2 overflow-hidden bg-sand py-8 sm:mt-4">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map(k => (
            <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {sectors.map(v => (
                <li key={v.href} className="flex items-center">
                  <Link href={v.href} tabIndex={k === 1 ? -1 : undefined} className="px-10 font-serif text-4xl text-navy transition-colors hover:text-gold-deep lg:text-5xl">{v.label}</Link>
                  <span className="size-2 rounded-full bg-gold" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="py-24 lg:py-36">
        <div className="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20">
          <h2 className="display text-[clamp(2.8rem,5.6vw,5rem)] leading-[1] [text-wrap:balance]">
            The right people, <span className="text-gold-deep">placed</span> in the right roles, from Dubai.
          </h2>
          <div className="grid gap-5 text-lg leading-relaxed text-muted">
            <p>Slingshot Consultancy is a recruitment agency in Al Garhoud, Dubai. We source, screen and place skilled manpower for employers in the UAE and overseas.</p>
            <p>We work across engineering, construction, oil and gas, facility management, automobile, hospitality and health care, and we help job seekers apply for verified openings.</p>
            <Link href="/contact" className="btn btn-gold mt-3 justify-self-start">Talk to a recruiter<Icon name="arrow" className="size-5" /></Link>
          </div>
        </div>
      </section>

      <StickySplit image={media.meeting} alt="Two people talking over coffee at a table">
        <Panel>
          <h2 className={h2}>Manpower for every sector we serve</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">Tell us the roles, numbers and salary. We source candidates, check their experience and documents, and send you a shortlist ready for interview.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {sectors.map(p => (
              <li key={p.href}>
                <Link href={p.href} className="flex items-center gap-3 rounded-xl bg-ivory px-4 py-4 text-[15px] font-medium transition-colors hover:bg-sand">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-deep"><Icon name="check" className="size-4" /></span>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-gold mt-10 self-start">Send your requirement<Icon name="arrow" className="size-5" /></Link>
        </Panel>
        <Panel>
          <h2 className={h2}>How hiring with us works</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">One recruiter handles your requirement from the first call until your new staff arrive, and keeps you updated at every step.</p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {steps.map(p => (
              <li key={p} className="flex min-h-14 items-center gap-3 border-b border-navy/10 text-[15px]">
                <Icon name="arrow" className="size-4 shrink-0 text-gold-deep" />{p}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-gold mt-10 self-start">Start hiring<Icon name="arrow" className="size-5" /></Link>
        </Panel>
      </StickySplit>

      <section className="py-24 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={h2}>Why people choose Slingshot</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">Whether you are hiring one specialist or a full team, we keep the process clear, quick and fair for employers and candidates alike.</p>
          </div>
          <dl className="border-t border-navy/15">
            {reasons.map(r => (
              <div key={r.title} className="grid gap-3 border-b border-navy/15 py-8 sm:grid-cols-[13rem_1fr] sm:gap-10">
                <dt className="font-serif text-3xl leading-tight">{r.title}</dt>
                <dd className="leading-relaxed text-muted">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy py-24 lg:py-32">
        <div aria-hidden="true" className="contours -z-10 [--cx:100%] [--cy:0%] [--cr:70%]" />
        <div aria-hidden="true" className="contours -z-10 [--cx:0%] [--cy:100%] [--cr:40%] [--cl:rgb(200_164_78/0.1)]" />
        <div className="wrap">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 className={`${h2} text-white`}>What our clients say</h2>
            <p className="max-w-md text-white/65">What employers say about working with our recruitment team.</p>
          </div>
          <div className="mt-14"><Testimonials /></div>
        </div>
      </section>

      <StickySplit image={media.family} alt="People walking along the beach at sunset" side="right" tone="bg-ivory">
        <Panel>
          <h2 className={h2}>Looking for work?</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">Browse current openings in the UAE and overseas, or send your CV so our recruiters can match you to the next role that fits.</p>
          <ul className="mt-10 border-t border-navy/12">
            {seeker.map(t => (
              <li key={t.title}>
                <Link href={t.href} className="group flex gap-5 border-b border-navy/12 py-6 transition-colors hover:bg-white/60 sm:px-3">
                  <Icon name={t.icon} className="mt-1 size-6 shrink-0 text-gold-deep" />
                  <span>
                    <span className="flex items-center gap-2 font-serif text-2xl leading-tight">{t.title}<Icon name="arrow" className="size-4 text-gold-deep transition-transform group-hover:translate-x-1" /></span>
                    <span className="mt-2 block leading-relaxed text-muted">{t.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <h2 className={h2}>Recruitment services and careers</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {[{ t: 'Recruitment', l: sectors }, { t: 'Careers', l: [...careers, { label: 'Apply for a Job', href: '/apply-job' }] }].map(col => (
              <div key={col.t}>
                <h3 className="text-sm font-semibold text-gold-deep">{col.t}</h3>
                <ul className="mt-3 grid">
                  {col.l.map(l => (
                    <li key={l.href}>
                      <Link href={l.href} className="group flex min-h-11 items-center gap-2 border-b border-navy/8 text-[15px] hover:text-gold-deep">
                        <Icon name="arrow" className="size-4 text-gold transition-transform group-hover:translate-x-1" />{l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/apply-job" className="btn btn-gold mt-12 self-start">Get hired<Icon name="arrow" className="size-5" /></Link>
        </Panel>
      </StickySplit>

      <CtaBand />

      <Faq />

      <section className="bg-sand py-24 lg:py-32">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className={h2}>Sectors we recruit for</h2>
            <Link href="/contact" className="btn btn-outline shrink-0 self-start sm:self-auto">Discuss your requirement</Link>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {featured.map(n => (
              <li key={n.href}>
                <Link href={n.href} className="zoom group relative isolate flex aspect-[454/584] items-end overflow-hidden rounded-[14px] bg-navy">
                  <Image src={n.image!} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                  <div className="p-7">
                    <h3 className="display text-[2.1rem] leading-[1.02] text-white">{n.label}</h3>
                    <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold">View sector<Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" /></p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
