import type { Metadata } from 'next'
import { ArticlePage } from '@/components/Sections'
import { articles } from '@/lib/articles'
import { media, programs } from '@/lib/site'

export const metadata: Metadata = { title: 'English Training Program', description: 'English training for students, professionals and job seekers preparing for study, work and migration abroad.' }

export default function EnglishPage() {
  return (
    <ArticlePage
      kind="article"
      meta={[{ label: 'Program', value: 'English training' }, { label: 'Levels', value: 'Beginner to advanced' }, { label: 'Office', value: 'Al Garhoud, Dubai' }]}
      article={articles['english-training-program']}
      eyebrow="Language training"
      image={media.subway}
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Programs' }, { label: 'English Training Program' }]}
      sideTitle="Programs"
      links={programs}
      current="/english-training-program"
    />
  )
}
