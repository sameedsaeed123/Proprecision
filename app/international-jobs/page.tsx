import type { Metadata } from 'next'
import { JobsPage } from '@/components/JobsPage'
import { media } from '@/lib/site'

export const metadata: Metadata = { title: 'International Job Offers', description: 'Overseas job offers in Europe with salary, benefits and visa processing time.' }

export default function InternationalJobs() {
  return <JobsPage type="international" title="International job offers" image={media.construction} />
}
