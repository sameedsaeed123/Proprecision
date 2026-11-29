import type { Metadata } from 'next'
import { ArticlePage } from '@/components/Sections'
import { articles } from '@/lib/articles'
import { canadaPathways, media, programs } from '@/lib/site'

export const metadata: Metadata = { title: 'Investment Programs', description: 'Residency and citizenship by investment, Golden Visas and business investment programs from Dubai.' }

export default function InvestmentPage() {
  return (
    <ArticlePage
      kind="split"
      article={articles['investment-programs']}
      eyebrow="Residency & citizenship by investment"
      image={media.meeting}
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Programs' }, { label: 'Investment Programs' }]}
      sideTitle="Programs"
      links={programs}
      current="/investment-programs"
      extra={{ title: 'Canada pathways', items: canadaPathways }}
    />
  )
}
