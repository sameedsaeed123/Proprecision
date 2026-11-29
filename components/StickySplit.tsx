import Image from 'next/image'

export function StickySplit({ image, alt, side = 'left', tone = 'bg-white', children }: { image: string; alt: string; side?: 'left' | 'right'; tone?: string; children: React.ReactNode }) {
  return (
    <section className={tone}>
      <div className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-0">
        <div className={`lg:sticky lg:top-24 lg:flex lg:self-start lg:h-[calc(100svh-6rem)] lg:items-center lg:py-8 ${side === 'right' ? 'lg:order-2' : ''}`}>
          <div className="zoom relative aspect-[4/5] w-full overflow-hidden rounded-[14px] lg:aspect-auto lg:h-full">
            <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="grid gap-16 lg:gap-0">{children}</div>
      </div>
    </section>
  )
}

export function Panel({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col justify-center lg:min-h-[calc(100svh-6rem)] lg:py-20">{children}</div>
}
