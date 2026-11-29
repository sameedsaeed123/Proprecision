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
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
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
            type="button"
            className="grid size-12 place-items-center rounded-xl border border-navy/10 lg:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            onClick={() => setMobile(!mobile)}
          >
            <Icon name={mobile ? 'x' : 'menu'} className="size-6" />
          </button>
        </div>

        <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-ivory transition-all duration-300 lg:hidden ${mobile ? 'visible opacity-100' : 'invisible opacity-0'}`}>
          <nav aria-label="Mobile" className="wrap flex flex-col py-6">
            {menu.map(group =>
              group.items ? (
                <details key={group.label} className="group border-b border-navy/10">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between font-serif text-3xl">
                    {group.label}
                    <Icon name="chevron" className="size-6 text-gold-deep transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="grid gap-1 pb-4">
                    {group.items.map(item => (
                      <li key={item.href}>
                        <Link href={item.href} className="flex min-h-12 items-center justify-between rounded-lg px-3 text-base hover:bg-white">
                          {item.label}
                          <Icon name="arrow" className="size-4 text-gold-deep" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link key={group.label} href={group.href!} className="flex min-h-16 items-center border-b border-navy/10 font-serif text-3xl">
                  {group.label}
                </Link>
              ),
            )}
            <div className="mt-8 grid gap-3">
              <Link href="/contact" className="btn btn-gold w-full">Get a free assessment</Link>
              <a href={`tel:${contact.tel}`} className="btn btn-outline w-full"><Icon name="phone" className="size-5" />{contact.phone}</a>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
