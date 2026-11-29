import type { Metadata } from 'next'
import { ContactForm } from '@/components/ContactForm'
import { Icon, type IconName } from '@/components/Icon'
import { PageHero } from '@/components/Sections'
import { contact } from '@/lib/site'

export const metadata: Metadata = { title: 'Contact Us', description: 'Call, email or visit ProPrecision Consultancy in Al Garhoud, Dubai for a free immigration assessment.' }

const cards: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: 'phone', label: 'Call us', value: contact.phone, href: `tel:${contact.tel}` },
  { icon: 'mail', label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: 'pin', label: 'Address', value: `${contact.address}, ${contact.po}` },
  { icon: 'clock', label: 'Office hours', value: contact.hours },
]

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Plan your move with us" lede="For all your needs, feel free to reach out. Our expert team in Al Garhoud, Dubai is ready to help with personalized solutions." crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} cta={{ label: 'Send a message', href: '#form' }} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow eyebrow-pill">Contact information</p>
          <h2 className="display mt-6 text-[clamp(2.6rem,4.5vw,3.75rem)]">Talk to a visa expert in Dubai</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">For all your needs, feel free to reach out to us. Our expert team is ready to help with personalized solutions.</p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {cards.map(c => {
              const body = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold"><Icon name={c.icon} className="size-5" /></span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-muted">{c.label}</span>
                    <span className="mt-0.5 block break-words font-medium">{c.value}</span>
                  </span>
                </>
              )
              return (
                <li key={c.label}>
                  {c.href ? <a href={c.href} className="lift flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-navy/8">{body}</a> : <div className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-navy/8">{body}</div>}
                </li>
              )
            })}
          </ul>
        </div>
        <div id="form" className="rounded-3xl bg-white p-6 ring-1 ring-navy/8 sm:p-10">
          <h2 className="font-serif text-4xl">Send us a message</h2>
          <p className="mt-2 text-muted">Tell us where you want to go and we will guide you to the right program.</p>
          <div className="mt-8"><ContactForm /></div>
        </div>
      </section>
      <section className="px-2 pb-2 sm:px-4 sm:pb-4">
        <iframe
          title="Map of ProPrecision Consultancy, Liberty Building, Al Garhoud, Dubai"
          src="https://www.google.com/maps?q=Liberty+Building+Al+Garhoud+Dubai&output=embed"
          loading="lazy"
          className="h-[28rem] w-full rounded-[14px] border-0 grayscale-[35%]"
        />
      </section>
    </>
  )
}
