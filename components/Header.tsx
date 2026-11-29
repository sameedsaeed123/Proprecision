'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { contact, menu } from '@/lib/site'
import { Icon } from './Icon'

export function Header() {
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = usePathname()
  const ref = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(null)
    setMobile(false)
  }, [path])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null)
        setMobile(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null)
    }
    const onResize = () => window.innerWidth >= 1024 && setMobile(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const wasOpen = useRef(false)
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    if (mobile) closeRef.current?.focus()
    else if (wasOpen.current) toggleRef.current?.focus()
    wasOpen.current = mobile
  }, [mobile])

  const isActive = (href?: string, items?: { href: string }[]) =>
    (href && path === href) || items?.some(i => path.startsWith(i.href))

  return (
    <>
      <div className="bg-navy text-[13px] text-white/80">
        <div className="wrap flex min-h-10 items-center justify-between gap-4 py-2">
          <span className="hidden items-center gap-2 md:flex">
            <Icon name="clock" className="size-4 text-gold" />
            Office hours {contact.hours}
          </span>
          <Link href="/contact" className="group mx-auto inline-flex items-center gap-2 font-medium text-gold md:mx-0">
            Get your free assessment today
            <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a href={`mailto:${contact.email}`} className="link-line hidden items-center gap-2 lg:flex">
            <Icon name="mail" className="size-4 text-gold" />
            {contact.email}
          </a>
        </div>
      </div>

      <header ref={ref} className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${scrolled ? 'shadow-[0_10px_30px_-18px_rgb(10_15_28/0.35)]' : ''}`}>
        <div className="wrap flex h-20 items-center justify-between gap-6">
          <Link href="/" className="shrink-0" aria-label="ProPrecision Consultancy Services, home">
            <Image src="/logo.png" alt="ProPrecision Consultancy Services" width={500} height={216} priority className="h-12 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {menu.map(group => (
                <li key={group.label} className="relative" onMouseEnter={() => group.items && setOpen(group.label)} onMouseLeave={() => setOpen(null)}>
                  {group.items ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={open === group.label}
                        onClick={() => setOpen(open === group.label ? null : group.label)}
                        className={`flex h-11 items-center gap-1 rounded-lg px-3.5 text-[15px] font-medium transition-colors hover:bg-ivory ${isActive(undefined, group.items) ? 'text-gold-deep' : ''}`}
                      >
                        {group.label}
                        <Icon name="chevron" className={`size-4 transition-transform duration-300 ${open === group.label ? 'rotate-180' : ''}`} />
                      </button>
                      <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-200 ${open === group.label ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}>
                        <ul className={`grid gap-1 rounded-2xl border border-navy/8 bg-white p-2.5 shadow-[0_30px_60px_-30px_rgb(10_15_28/0.45)] ${group.items.length > 4 ? 'w-[30rem] grid-cols-2' : 'w-64'}`}>
                          {group.items.map(item => (
                            <li key={item.href}>
                              <Link href={item.href} className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[15px] transition-colors hover:bg-ivory ${path === item.href ? 'bg-ivory text-gold-deep' : ''}`}>
                                {item.label}
                                <Icon name="arrow" className="size-4 -translate-x-1 text-gold opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link href={group.href!} className={`flex h-11 items-center rounded-lg px-3.5 text-[15px] font-medium transition-colors hover:bg-ivory ${isActive(group.href) ? 'text-gold-deep' : ''}`}>
                      {group.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={`tel:${contact.tel}`} className="group flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-gold-soft text-gold-deep transition-colors group-hover:bg-gold group-hover:text-navy">
                <Icon name="phone" className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">Call us now</span>
                <span className="block text-[15px] font-semibold">{contact.phone}</span>
              </span>
            </a>
            <Link href="/contact" className="btn btn-gold hidden xl:inline-flex">Free assessment</Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="group grid size-12 place-items-center rounded-xl bg-navy text-white transition active:scale-95 lg:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setMobile(true)}
          >
            <span aria-hidden="true" className="grid gap-1.5">
              <span className="block h-0.5 w-6 rounded bg-white" />
              <span className="block h-0.5 w-4 justify-self-end rounded bg-gold transition-all group-hover:w-6" />
              <span className="block h-0.5 w-6 rounded bg-white" />
            </span>
          </button>
        </div>
      </header>

      <div inert={!mobile} className={`fixed inset-0 z-[60] transition-[visibility] duration-500 lg:hidden ${mobile ? 'visible' : 'invisible'}`}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setMobile(false)}
          className={`absolute inset-0 bg-navy/60 backdrop-blur-sm transition-opacity duration-500 ${mobile ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-[min(90vw,26rem)] flex-col overflow-hidden bg-navy text-white shadow-[-30px_0_60px_-20px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobile ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div aria-hidden="true" className="contours [--cr:80%]" />
          <div className="relative flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
            <Link href="/" className="rounded-lg bg-white px-3 py-2" aria-label="ProPrecision Consultancy Services, home">
              <Image src="/logo.png" alt="ProPrecision Consultancy Services" width={500} height={216} className="h-8 w-auto" />
            </Link>
            <button ref={closeRef} type="button" onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-gold hover:text-navy active:scale-95">
              <Icon name="x" className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-6 py-4">
            <ul>
              {menu.map((group, i) => (
                <li
                  key={group.label}
                  style={{ transitionDelay: mobile ? `${120 + i * 60}ms` : '0ms' }}
                  className={`border-b border-white/10 transition duration-500 ease-out ${mobile ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}
                >
                  {group.items ? (
                    <details className="group/d" open={isActive(undefined, group.items) || undefined}>
                      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-serif text-[1.9rem] leading-none [&::-webkit-details-marker]:hidden">
                        {group.label}
                        <span className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-white/20 transition-transform duration-300 group-open/d:rotate-45 group-open/d:bg-gold group-open/d:text-navy group-open/d:ring-gold">
                          <Icon name="x" className="size-4 rotate-45" />
                        </span>
                      </summary>
                      <ul className="grid gap-0.5 pb-4">
                        {group.items.map(item => (
                          <li key={item.href}>
                            <Link href={item.href} aria-current={path === item.href ? 'page' : undefined} className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-[16px] transition-colors hover:bg-white/5 hover:text-gold ${path === item.href ? 'text-gold' : 'text-white/75'}`}>
                              {item.label}
                              <Icon name="arrow" className="size-4 text-gold/70" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={group.href!} aria-current={path === group.href ? 'page' : undefined} className={`flex min-h-16 items-center py-4 font-serif text-[1.9rem] leading-none transition-colors hover:text-gold ${path === group.href ? 'text-gold' : ''}`}>
                      {group.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div
            style={{ transitionDelay: mobile ? '450ms' : '0ms' }}
            className={`relative shrink-0 border-t border-white/10 bg-navy-2/80 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 transition duration-500 ${mobile ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
          >
            <Link href="/contact" className="btn btn-gold min-h-14 w-full text-base">Get a free assessment<Icon name="arrow" className="size-5" /></Link>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <a href={`tel:${contact.tel}`} className="flex min-h-12 items-center justify-center gap-2 rounded-xl ring-1 ring-white/15 transition hover:bg-white/5"><Icon name="phone" className="size-4 text-gold" />Call us</a>
              <a href={`mailto:${contact.email}`} className="flex min-h-12 items-center justify-center gap-2 rounded-xl ring-1 ring-white/15 transition hover:bg-white/5"><Icon name="mail" className="size-4 text-gold" />Email us</a>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-white/55"><Icon name="clock" className="size-3.5 text-gold" />Office hours {contact.hours}</p>
          </div>
        </div>
      </div>
    </>
  )
}
