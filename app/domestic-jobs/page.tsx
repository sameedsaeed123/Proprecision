import type { Metadata } from 'next'
import { JobsPage } from '@/components/JobsPage'
import { media } from '@/lib/site'

export const metadata: Metadata = { title: 'Domestic Job Offers', description: 'Current job offers in the UAE with salary, working hours and requirements.' }

export default function DomesticJobs() {
  return <JobsPage type="domestic" title="Domestic job offers" image={media.businesses} />
}
