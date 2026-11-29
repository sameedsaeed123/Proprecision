import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/Sections'
import { articles } from '@/lib/articles'
import { sectors, summary } from '@/lib/site'

const find = (slug: string) => sectors.find(s => s.href.endsWith('/' + slug))

export const generateStaticParams = () => sectors.map(s => ({ slug: s.href.split('/').pop()! }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return { title: articles[slug]?.title, description: summary(articles[slug]) }
}

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const nav = find(slug)
  if (!nav || !articles[slug]) notFound()
  return (
    <ArticlePage
      kind="article"
      meta={[{ label: 'Service', value: 'Recruitment' }, { label: 'Sector', value: nav.label }, { label: 'Office', value: 'Al Garhoud, Dubai' }]}
      article={articles[slug]}
      eyebrow="Domestic & overseas recruitment"
      image={nav.image!}
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Recruitment' }, { label: nav.label }]}
      sideTitle="Recruitment"
      links={sectors}
      current={nav.href}
    />
  )
}
