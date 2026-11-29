import Image from 'next/image'
import Link from 'next/link'
import { careers, contact, programs, sectors, visas } from '@/lib/site'
import { Icon } from './Icon'
import { Newsletter } from './Newsletter'

const columns = [
  { title: 'Visa & Immigration', links: visas },
  { title: 'Recruitment', links: sectors },
  { title: 'Programs', links: programs },
  { title: 'Careers', links: [...careers, { label: 'Contact Us', href: '/contact' }] },
]

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="contours -z-10 [--cx:0%] [--cy:0%] [--cr:45%]" />
      <div className="wrap grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.1fr_2fr] lg:gap-20">
        <div>
          <Link href="/" className="inline-block rounded-xl bg-white px-4 py-3" aria-label="ProPrecision Consultancy Services, home">
            <Image src="/logo.png" alt="ProPrecision Consultancy Services" width={500} height={216} className="h-11 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm font-serif text-3xl leading-tight">Your global journey starts here. Trusted visa experts in Dubai.</p>
          <div className="mt-8">
            <p className="text-sm font-semibold">Subscribe to our newsletter</p>
            <p className="mt-1 text-sm text-white/60">Enter your email address to get the latest updates and offers from us.</p>
            <Newsletter />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {columns.map(col => (
            <div key={col.title}>
              <p className="eyebrow text-gold">{col.title}</p>
              <ul className="mt-5 grid gap-1">
                {col.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-line inline-flex min-h-9 items-center text-[15px] text-white/75 transition-colors hover:text-white">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap grid gap-6 border-b border-white/10 py-10 text-[15px] text-white/75 md:grid-cols-4">
        <a href={`tel:${contact.tel}`} className="flex min-h-11 items-center gap-3 hover:text-white"><Icon name="phone" className="size-5 shrink-0 text-gold" />{contact.phone}</a>
        <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-3 break-all hover:text-white"><Icon name="mail" className="size-5 shrink-0 text-gold" />{contact.email}</a>
        <p className="flex items-start gap-3"><Icon name="pin" className="mt-0.5 size-5 shrink-0 text-gold" />{contact.address}, {contact.po}</p>
        <p className="flex items-start gap-3"><Icon name="clock" className="mt-0.5 size-5 shrink-0 text-gold" />Office hours {contact.hours}</p>
      </div>

      <div className="wrap overflow-hidden pt-10">
        <p aria-hidden="true" className="select-none whitespace-nowrap text-center font-serif text-[15.5vw] leading-[0.8] tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgb(200_164_78/0.55)] lg:text-[13.4rem]">
          ProPrecision
        </p>
      </div>
      <div className="wrap flex flex-col gap-2 py-8 text-sm text-white/50 sm:flex-row sm:justify-between">
        <p>Copyright © {new Date().getFullYear()} ProPrecision Consultancy Services. All rights reserved.</p>
        <p>Dubai, United Arab Emirates</p>
      </div>
    </footer>
  )
}
