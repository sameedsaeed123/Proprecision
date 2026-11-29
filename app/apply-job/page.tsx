import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from '@/components/ContactForm'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/Sections'
import { media } from '@/lib/site'

export const metadata: Metadata = { title: 'Apply for a Job', description: 'Apply for a domestic or international job offer through ProPrecision Consultancy.' }

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ job?: string; country?: string }> }) {
  const { job, country } = await searchParams
  const role = job ? `${job}${country ? ` (${country})` : ''}` : ''
  return (
    <>
      <PageHero kind="split" image={media.construction} eyebrow="Careers" title={role ? `Apply: ${job}` : 'Apply for a job'} lede={role ? `Recruitment for ${role}. Send your details and our team replies with the next steps.` : 'Send your details and our recruitment team replies with the next steps.'} crumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }, { label: 'Apply' }]} cta={{ label: 'Fill in the form', href: '#form' }} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:py-24">
        <div>
          <h2 className="display text-[clamp(2.4rem,4vw,3.5rem)]">Send your application</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">Share your details and experience. Our recruitment team checks your profile against the role and replies with the next steps. Keep your passport, CV, last qualification and experience letters ready.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/international-jobs" className="btn btn-outline"><Icon name="left" className="size-5" />International jobs</Link>
            <Link href="/domestic-jobs" className="btn btn-outline">Domestic jobs</Link>
          </div>
        </div>
        <div id="form" className="rounded-3xl bg-white p-6 ring-1 ring-navy/8 sm:p-10">
          <ContactForm service="Job application" message={role ? `I would like to apply for: ${role}.\n\nMy experience: ` : ''} submitLabel="Send application" />
        </div>
      </section>
    </>
  )
}
