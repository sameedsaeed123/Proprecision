import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { Instrument_Serif, Inter } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Icon } from '@/components/Icon'
import { contact } from '@/lib/site'
import './globals.css'

const serif = Instrument_Serif({ weight: '400', subsets: ['latin'], variable: '--font-instrument', display: 'swap' })
const sans = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'ProPrecision Consultancy | Immigration and study abroad from Dubai', template: '%s | ProPrecision Consultancy' },
  description: 'Immigration, study abroad and overseas recruitment from Dubai since 1998. Visas for the US, UK, Canada, Australia, New Zealand and Europe.',
  icons: { icon: '/logo.png' },
  openGraph: { title: 'ProPrecision Consultancy', description: 'Immigration and study abroad plans from Dubai.', images: ['/logo.png'] },
}

export const viewport: Viewport = { themeColor: '#0a0f1c' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-gold px-4 py-3 font-semibold text-navy transition-transform focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" className="pb-20 lg:pb-0">{children}</main>
        <Footer />
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-navy/10 bg-white/95 p-2 backdrop-blur lg:hidden">
          <a href={`tel:${contact.tel}`} className="btn btn-outline min-h-12"><Icon name="phone" className="size-5" />Call us</a>
          <Link href="/contact" className="btn btn-gold min-h-12">Free assessment</Link>
        </div>
      </body>
    </html>
  )
}
