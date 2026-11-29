import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="display text-[clamp(6rem,18vw,12rem)] text-gold">404</p>
        <h1 className="display mt-2 text-5xl">This page took a different route</h1>
        <Link href="/" className="btn btn-gold mt-10">Back to home</Link>
      </div>
    </section>
  )
}
