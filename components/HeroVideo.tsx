'use client'

import { useEffect, useRef, useState } from 'react'

export function HeroVideo({ src, mobileSrc, poster, fallback }: { src: string; mobileSrc: string; poster: string; fallback: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.muted = true
    if (window.matchMedia('(max-width: 767px)').matches && !v.src.endsWith(mobileSrc)) v.src = mobileSrc
    let visible = true
    const sync = () => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause())
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    io.observe(v)
    v.addEventListener('canplay', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      v.removeEventListener('canplay', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [mobileSrc])

  if (failed)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={fallback} alt="" aria-hidden="true" className="absolute inset-0 size-full animate-[kenburns_24s_ease-in-out_infinite_alternate] object-cover" />

  return <video ref={ref} className="absolute inset-0 size-full object-cover object-[15%_center] md:object-center" src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" onError={() => setFailed(true)} />
}
