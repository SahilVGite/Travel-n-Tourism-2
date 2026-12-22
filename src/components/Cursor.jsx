import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.1 })
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.1 })
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    gsap.set([dot.current, ring.current], { opacity: 0 })
    let shown = false
    const move = (e) => {
      if (!shown) { shown = true; gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY }); gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 }) }
      xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY) }
    const over = (e) => {
      const t = e.target.closest('[data-cursor], a, button')
      const text = t?.dataset?.cursor
      label.current.textContent = text || ''
      gsap.to(ring.current, { scale: text ? 3.2 : t ? 1.8 : 1, backgroundColor: text ? '#e2725b' : 'rgba(226,114,91,0)', duration: 0.4 })
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.3 })
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[110] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={dot} className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-clay" />
      <div ref={ring} className="absolute -left-5 -top-5 w-10 h-10 rounded-full border border-clay flex items-center justify-center">
        <span ref={label} className="text-[5px] uppercase tracking-widest text-white font-semibold" />
      </div>
    </div>
  )
}
