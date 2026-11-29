import Image from 'next/image'
import Link from 'next/link'
import type { Article, NavLink } from '@/lib/types'
import { contact, faqs } from '@/lib/site'
import { Icon } from './Icon'

export function CtaBand({ title = 'Get your free assessment today', button = 'Send a message' }: { title?: string; button?: string }) {
  return (
    <section className="bg-gold">
      <div className="wrap flex flex-col gap-8 py-16 md:flex-row md:items-center md:gap-10 lg:py-20">
        <h2 className="display shrink-0 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy">{title}</h2>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-navy/40 md:block" />
        <Link href="/contact" className="btn btn-navy w-full md:w-auto">{button}<Icon name="arrow" className="size-5" /></Link>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="py-24 lg:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow eyebrow-pill">Frequently asked questions</p>
          <h2 className="display mt-6 text-[clamp(2.6rem,5vw,4.25rem)]">Got questions? We have answers.</h2>
        </div>
        <div className="mx-auto mt-12 max-w-4xl rounded-3xl bg-sand p-3 sm:p-5">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-navy/10 last:border-0" open={i === 0}>
              <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 px-4 py-5 text-lg font-medium">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-gold-deep transition-transform duration-300 group-open:rotate-45">
                  <Icon name="x" className="size-4 rotate-45" />
                </span>
              </summary>
              <p className="px-4 pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn btn-gold">Ask an advisor</Link>
          <a href={`tel:${contact.tel}`} className="btn btn-outline"><Icon name="phone" className="size-5" />{contact.phone}</a>
        </div>
      </div>
    </section>
  )
}

type Crumb = { label: string; href?: string }
export type HeroKind = 'band' | 'split' | 'article'
type HeroProps = { kind?: HeroKind; eyebrow: string; title: string; lede?: string; image?: string; crumbs: Crumb[]; meta?: { label: string; value: string }[]; cta?: { label: string; href: string } }

function Crumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-navy/30">/</span>}
            {c.href ? <Link href={c.href} className="link-line hover:text-navy">{c.label}</Link> : <span aria-current="page" className="text-gold-deep">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function HeroActions({ cta }: { cta?: { label: string; href: string } }) {
  return (
    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
      <Link href={cta?.href ?? '/contact'} className="btn btn-gold">{cta?.label ?? 'Get a free assessment'}<Icon name="arrow" className="size-5" /></Link>
      <a href={`tel:${contact.tel}`} className="btn btn-outline"><Icon name="phone" className="size-5" />{contact.phone}</a>
    </div>
  )
}

export function PageHero({ kind = 'band', eyebrow, title, lede, image, crumbs, meta, cta }: HeroProps) {
  if (kind === 'split' && image)
    return (
      <section className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="animate-rise">
          <Crumbs crumbs={crumbs} />
          <p className="eyebrow eyebrow-pill mt-8">{eyebrow}</p>
          <h1 className="display mt-6 text-[clamp(3.2rem,6.5vw,6rem)]">{title}</h1>
          {lede && <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{lede}</p>}
          <HeroActions cta={cta} />
        </div>
        <div className="animate-rise relative aspect-[5/4.4] overflow-hidden rounded-[14px] bg-gold [animation-delay:150ms]">
          <svg aria-hidden="true" className="absolute size-0"><filter id="streak"><feGaussianBlur stdDeviation="46 3" /></filter></svg>
          <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="scale-125 object-cover saturate-150 [filter:url(#streak)]" />
          <div className="absolute inset-0 bg-gold/35 mix-blend-multiply" />
          <div className="zoom absolute inset-[13%] overflow-hidden rounded-[10px] shadow-[0_30px_60px_-20px_rgb(10_15_28/0.6)]">
            <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 38vw, 75vw" className="object-cover" />
          </div>
        </div>
      </section>
    )

  if (kind === 'article')
    return (
      <section className="bg-sand">
        <div className="wrap grid gap-10 pb-16 pt-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:pb-20 lg:pt-16">
          <div className="order-2 grid content-end gap-4 text-sm lg:order-1">
            {meta?.map(m => (
              <p key={m.label}><span className="text-muted">{m.label}: </span><span className="font-medium">{m.value}</span></p>
            ))}
          </div>
          <div className="animate-rise order-1 lg:order-2">
            <Crumbs crumbs={crumbs} />
            <p className="eyebrow eyebrow-pill mt-8">{eyebrow}</p>
            <h1 className="display mt-6 max-w-4xl text-[clamp(3.2rem,6.5vw,6rem)]">{title}</h1>
            {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>}
          </div>
        </div>
        {image && (
          <div className="bg-[linear-gradient(var(--color-sand)_50%,var(--color-ivory)_50%)] px-2 sm:px-4">
            <div className="zoom relative mx-auto aspect-[16/7] max-w-[96rem] overflow-hidden rounded-[14px]">
              <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        )}
      </section>
    )

  return (
    <section className="px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="relative overflow-hidden rounded-[14px] bg-sand">
        <div aria-hidden="true" className="absolute -right-24 -top-24 size-96 rounded-full bg-gold/20 blur-3xl" />
        <div className="wrap animate-rise relative py-16 lg:py-24">
          <Crumbs crumbs={crumbs} />
          <p className="eyebrow eyebrow-pill mt-8">{eyebrow}</p>
          <h1 className="display mt-6 max-w-5xl text-[clamp(3.2rem,8vw,7.5rem)]">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>}
          <HeroActions cta={cta} />
        </div>
      </div>
    </section>
  )
}

export const firstSentence = (a: Article) => {
  const b = a.blocks.find(x => x.type === 'p')
  return b && b.type === 'p' ? b.text.replaceAll('ProPrecisionConsultancy', 'ProPrecision Consultancy').split(/(?<=\.)\s/)[0] : undefined
}

export function ArticleBody({ article }: { article: Article }) {
  const last = article.blocks.length - 1
  return (
    <div className="article">
      {article.blocks.map((b, i) => {
        if (b.type === 'list') return <ul key={i}>{b.items.map(item => <li key={item}>{item}</li>)}</ul>
        if (b.type === 'h') return /^\d+\./.test(b.text) ? <h3 key={i}>{b.text}</h3> : <h2 key={i}>{b.text}</h2>
        if (i === last && /connect with/i.test(b.text))
          return (
            <div key={i} className="!mt-12 rounded-2xl border-l-0 bg-navy p-8 text-white sm:p-10">
              <p className="!text-white font-serif !text-3xl !leading-tight">{b.text.replace('ProPrecisionConsultancy', 'ProPrecision Consultancy')}</p>
              <Link href="/contact" className="btn btn-gold mt-6">Get a free assessment<Icon name="arrow" className="size-5" /></Link>
            </div>
          )
        return <p key={i}>{b.text.replaceAll('ProPrecisionConsultancy', 'ProPrecision Consultancy')}</p>
      })}
    </div>
  )
}

export function Sidebar({ title, links, current, extra }: { title: string; links: NavLink[]; current: string; extra?: { title: string; items: string[] } }) {
  return (
    <aside className="grid content-start gap-6 lg:sticky lg:top-28">
      <nav aria-label={title} className="rounded-2xl bg-white p-3 ring-1 ring-navy/8">
        <p className="eyebrow px-4 pb-2 pt-3">{title}</p>
        <ul>
          {links.map(l => (
            <li key={l.href}>
              <Link href={l.href} aria-current={l.href === current ? 'page' : undefined} className={`group flex min-h-12 items-center justify-between rounded-xl px-4 text-[15px] transition-colors ${l.href === current ? 'bg-navy text-white' : 'hover:bg-ivory'}`}>
                {l.label}
                <Icon name="arrow" className={`size-4 transition-transform group-hover:translate-x-1 ${l.href === current ? 'text-gold' : 'text-gold-deep'}`} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {extra && (
        <div className="rounded-2xl bg-sand p-7">
          <p className="eyebrow">{extra.title}</p>
          <ul className="mt-4 grid gap-3">
            {extra.items.map(item => (
              <li key={item} className="flex gap-3 text-[15px]"><Icon name="check" className="mt-0.5 size-5 shrink-0 text-gold-deep" />{item}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="relative overflow-hidden rounded-2xl bg-navy p-8 text-white">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-gold/15 blur-2xl" />
        <p className="eyebrow text-gold">Quick contact</p>
        <p className="mt-3 font-serif text-3xl leading-tight">How can we help?</p>
        <p className="mt-2 text-sm text-white/65">If you need any help, feel free to contact us.</p>
        <div className="mt-6 grid gap-3 text-[15px]">
          <a href={`tel:${contact.tel}`} className="flex min-h-11 items-center gap-3 hover:text-gold"><Icon name="phone" className="size-5 text-gold" />{contact.phone}</a>
          <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-3 break-all hover:text-gold"><Icon name="mail" className="size-5 shrink-0 text-gold" />{contact.email}</a>
        </div>
        <Link href="/contact" className="btn btn-gold mt-6 w-full">Send a message</Link>
      </div>
    </aside>
  )
}

export function ArticlePage(props: { kind?: HeroKind; article: Article; eyebrow: string; image: string; crumbs: Crumb[]; sideTitle: string; links: NavLink[]; current: string; extra?: { title: string; items: string[] }; meta?: { label: string; value: string }[] }) {
  return (
    <>
      <PageHero kind={props.kind} eyebrow={props.eyebrow} title={props.article.title} lede={firstSentence(props.article)} image={props.image} crumbs={props.crumbs} meta={props.meta} />
      <section className="wrap grid gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20 lg:py-28">
        <ArticleBody article={props.article} />
        <Sidebar title={props.sideTitle} links={props.links} current={props.current} extra={props.extra} />
      </section>
      <CtaBand />
    </>
  )
}
