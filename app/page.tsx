import Image from 'next/image'
import Link from 'next/link'
import { HeroVideo } from '@/components/HeroVideo'
import { Icon } from '@/components/Icon'
import { CtaBand, Faq } from '@/components/Sections'
import { Panel, StickySplit } from '@/components/StickySplit'
import { Testimonials } from '@/components/Testimonials'
import { canadaPathways, canadaPrograms, media, news, programs, reasons, sectors, stats, tools, visas } from '@/lib/site'

const paths = [
  { tag: 'Visa & Immigration', title: 'Move abroad, together', text: 'Green Cards, PR and family routes for the US, UK, Canada, Australia, New Zealand and Europe.', image: media.families, href: '/visa-and-immigration-services/canada' },
  { tag: 'Recruitment', title: 'Hire skilled people', text: 'Domestic and overseas manpower for engineering, construction, oil and gas, hospitality and health care.', image: media.businesses, href: '/domestic-and-overseas-recruitment/engineering-works' },
  { tag: 'Careers', title: 'Find work overseas', text: 'Live domestic and international job offers with salary, benefits and visa processing time.', image: media.professionals, href: '/international-jobs' },
]

export default function Home() {
  return (
    <>
      <section className="px-2 pt-2 sm:px-4 sm:pt-4">
        <div className="relative isolate flex min-h-[calc(100svh-8.5rem)] items-center overflow-hidden rounded-[14px] bg-navy lg:min-h-[44rem]">
          <HeroVideo src={media.heroVideo} mobileSrc={media.heroVideoMobile} poster={media.heroPoster} fallback={media.airport} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(10_15_28/0.25),rgb(10_15_28/0.7))]" />
          <div className="wrap relative py-24 text-center">
            <p className="eyebrow eyebrow-pill animate-rise bg-navy/30 text-gold backdrop-blur">Start your journey · Dubai since 1998</p>
            <h1 className="display animate-rise mx-auto mt-7 max-w-5xl text-[clamp(3.2rem,9vw,7.875rem)] text-white [animation-delay:120ms]">
              Immigration and study abroad, <em className="text-gold">from Dubai</em>
            </h1>
            <p className="animate-rise mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/90 [animation-delay:240ms]">
              Founded by immigration lawyers in 1998, we guide students, professionals and families to Canada, Australia, the UK, the US, New Zealand and Europe.
            </p>
            <div className="animate-rise mt-10 flex flex-col justify-center gap-3 [animation-delay:360ms] sm:flex-row">
              <Link href="/contact" className="btn btn-gold">Book a free consultation<Icon name="arrow" className="size-5" /></Link>
              <Link href="#destinations" className="btn btn-light">Explore destinations</Link>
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
                <p className="eyebrow text-gold">{p.tag}</p>
                <h3 className="display mt-3 text-[clamp(2.2rem,3.4vw,3rem)] text-white">{p.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/85">{p.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">Learn more<Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="destinations" aria-label="Destinations" className="mt-2 overflow-hidden bg-sand py-8 sm:mt-4">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map(k => (
            <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {visas.map(v => (
                <li key={v.href} className="flex items-center">
                  <Link href={v.href} tabIndex={k === 1 ? -1 : undefined} className="px-10 font-serif text-4xl text-navy transition-colors hover:text-gold-deep lg:text-5xl">{v.label}</Link>
                  <span className="size-2 rounded-full bg-gold" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="py-24 text-center lg:py-36">
        <div className="wrap">
          <p className="display text-[clamp(6rem,20vw,16rem)] leading-[0.85] text-navy">25<span className="text-gold">+</span></p>
          <h2 className="display mt-4 text-[clamp(2.4rem,4.6vw,4.25rem)]">years of journeys from Dubai</h2>
          <div className="mx-auto mt-8 grid max-w-3xl gap-4 text-lg leading-relaxed text-muted">
            <p>ProPrecision Consultancy is an immigration and overseas education firm established by a group of immigration lawyers in 1998. We have been providing hassle-free immigration services to countries like Canada and Australia from Dubai.</p>
            <p>We also deliver quality overseas education services for Canada, Australia, the UK, Germany, New Zealand and the USA, serving students and working professionals alike.</p>
          </div>
          <Link href="/contact" className="btn btn-gold mt-10">Talk to an advisor<Icon name="arrow" className="size-5" /></Link>
        </div>
      </section>

      <StickySplit image={media.meeting} alt="Two people discussing plans at a small round desk">
        <Panel>
            <p className="eyebrow eyebrow-pill self-start">Canada PR</p>
            <h2 className="display mt-6 text-[clamp(2.8rem,5vw,4.25rem)]">Canada PR through nomination</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">Unlock your pathway to Canadian Permanent Residency through Provincial Nominee Programs (PNPs). Our experienced immigration consultants offer reliable, step-by-step guidance to help you reach your immigration goals with confidence.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {canadaPrograms.map(p => (
                <li key={p} className="flex items-center gap-3 rounded-xl bg-ivory px-4 py-4 text-[15px] font-medium">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-deep"><Icon name="check" className="size-4" /></span>
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/visa-and-immigration-services/canada" className="btn btn-gold mt-10 self-start">Explore Canada PR<Icon name="arrow" className="size-5" /></Link>
        </Panel>
        <Panel>
          <p className="eyebrow eyebrow-pill self-start">Investment & federal routes</p>
          <h2 className="display mt-6 text-[clamp(2.8rem,5vw,4.25rem)]">Canada immigration pathways</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">Every route to Canada has its own rules. We match your profile to the program that fits, then prepare and file every step with you.</p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {canadaPathways.map(p => (
              <li key={p} className="flex min-h-14 items-center gap-3 border-b border-navy/10 text-[15px]">
                <Icon name="arrow" className="size-4 shrink-0 text-gold-deep" />{p}
              </li>
            ))}
          </ul>
          <Link href="/investment-programs" className="btn btn-gold mt-10 self-start">Explore investment programs<Icon name="arrow" className="size-5" /></Link>
        </Panel>
      </StickySplit>

      <section className="py-24 lg:py-32">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow eyebrow-pill">Our process</p>
              <h2 className="display mt-6 text-[clamp(2.8rem,5vw,4.25rem)]">Why people choose ProPrecision</h2>
            </div>
            <p className="text-lg leading-relaxed text-muted lg:justify-self-end lg:max-w-md">Our process ensures a smooth immigration journey. From consultation to completion, we give clear guidance and keep you informed, so the experience is efficient and stress-free.</p>
          </div>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <li key={r.title} className="group bg-ivory p-8 transition-colors hover:bg-white">
                <span className="font-serif text-6xl text-gold transition-transform duration-300 group-hover:-translate-y-1 inline-block">0{i + 1}</span>
                <h3 className="mt-8 text-xl font-semibold">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy py-24 lg:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[repeating-radial-gradient(circle_at_85%_10%,transparent_0_34px,rgb(200_164_78/0.09)_34px_35px)]" />
        <div className="wrap">
          <p className="eyebrow eyebrow-pill text-gold">Client testimonials</p>
          <h2 className="mt-5 max-w-xl text-lg text-white/70">What customers say about ProPrecision Consultancy. Our qualified and dependable consultants help you get the most out of your immigration.</h2>
          <div className="mt-14"><Testimonials /></div>
        </div>
      </section>

      <StickySplit image={media.family} alt="A family walking happily near a beach" side="right" tone="bg-ivory">
        <Panel>
            <p className="eyebrow eyebrow-pill self-start">Exclusive tools</p>
            <h2 className="display mt-6 text-[clamp(2.8rem,5vw,4.25rem)]">Immigration tools, guided by experts</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">We give you skilled staff to help you get the most out of your immigration. Our qualified and dependable consultants run each tool with you.</p>
            <ul className="mt-10 grid gap-4">
              {tools.map(t => (
                <li key={t.title}>
                  <Link href="/contact" className="lift group flex gap-5 rounded-2xl bg-white p-6 ring-1 ring-navy/8">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold"><Icon name={t.icon} className="size-6" /></span>
                    <span>
                      <span className="flex items-center gap-2 text-lg font-semibold">{t.title}<Icon name="arrow" className="size-4 text-gold-deep transition-transform group-hover:translate-x-1" /></span>
                      <span className="mt-1 block leading-relaxed text-muted">{t.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
        </Panel>
        <Panel>
            <p className="eyebrow eyebrow-pill self-start">Our services</p>
            <h2 className="display mt-6 text-[clamp(2.8rem,5vw,4.25rem)]">Visa, recruitment and training services</h2>
            <div className="mt-12 grid gap-10 sm:grid-cols-3">
              {[{ t: 'Visa & Immigration', l: visas }, { t: 'Recruitment', l: sectors }, { t: 'Programs', l: programs }].map(col => (
                <div key={col.t}>
                  <p className="eyebrow">{col.t}</p>
                  <ul className="mt-4 grid">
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
            <Link href="/contact" className="btn btn-gold mt-12 self-start">Get a free assessment<Icon name="arrow" className="size-5" /></Link>
        </Panel>
      </StickySplit>

      <CtaBand title="Start your journey" button="Get your free assessment" />

      <Faq />

      <section className="bg-sand py-24 lg:py-32">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow eyebrow-pill">Latest posts</p>
              <h2 className="display mt-6 text-[clamp(2.8rem,5vw,4.25rem)]">World immigration news and updates</h2>
            </div>
            <Link href="/contact" className="btn btn-outline shrink-0">Ask about your case</Link>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {news.map(n => (
              <li key={n.title} className="zoom group relative isolate flex aspect-[454/584] items-end overflow-hidden rounded-[14px] bg-navy">
                <Image src={n.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                <div className="p-7">
                  <p className="eyebrow eyebrow-pill text-gold">{n.tag}</p>
                  <h3 className="display mt-4 text-[2.1rem] leading-[1.02] text-white">{n.title}</h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gold">
        <ul className="wrap grid grid-cols-2 gap-y-12 py-16 lg:grid-cols-4 lg:py-20">
          {stats.map(s => (
            <li key={s.label} className="text-center">
              <p className="display text-[clamp(3.5rem,7vw,6rem)] text-navy">{s.value}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy/75">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
