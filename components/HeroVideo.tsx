'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

export function HeroVideo({ src, mobileSrc, poster, fallback }: { src: string; mobileSrc: string; poster: string; fallback: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause()
      setPlaying(false)
      return
    }
    v.muted = true
    if (window.matchMedia('(max-width: 767px)').matches && !v.src.endsWith(mobileSrc)) v.src = mobileSrc
    const start = () => v.play().catch(() => {})
    const onVisible = () => !document.hidden && v.dataset.user !== 'paused' && start()
    start()
    v.addEventListener('canplay', start)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      v.removeEventListener('canplay', start)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [mobileSrc])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      v.dataset.user = ''
      v.play()
    } else {
      v.dataset.user = 'paused'
      v.pause()
    }
  }

  if (failed)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={fallback} alt="" aria-hidden="true" className="absolute inset-0 size-full animate-[kenburns_24s_ease-in-out_infinite_alternate] object-cover" />

  return (
    <>
      <video ref={ref} className="absolute inset-0 size-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" onError={() => setFailed(true)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        className="absolute bottom-5 right-5 z-10 grid size-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/25"
      >
        <Icon name={playing ? 'pause' : 'play'} className="size-4" />
      </button>
    </>
  )
}
