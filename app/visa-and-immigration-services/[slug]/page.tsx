import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/Sections'
import { articles } from '@/lib/articles'
import { summary, visas } from '@/lib/site'

const find = (slug: string) => visas.find(v => v.href.endsWith('/' + slug))

export const generateStaticParams = () => visas.map(v => ({ slug: v.href.split('/').pop()! }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return { title: articles[slug]?.title, description: summary(articles[slug]) }
}

export default async function VisaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const nav = find(slug)
  if (!nav || !articles[slug]) notFound()
  return (
    <ArticlePage
      kind="split"
      article={articles[slug]}
      eyebrow={`${nav.label} visa & immigration`}
      image={nav.image!}
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Visa & Immigration' }, { label: nav.label }]}
      sideTitle="Visa & Immigration"
      links={visas}
      current={nav.href}
    />
  )
}
