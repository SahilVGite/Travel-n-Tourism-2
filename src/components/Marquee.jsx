import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'

/** Infinite marquee that flips direction with scroll direction and speeds up with velocity. */
export default function Marquee({ items, className = '', speed = 30 }) {
  const root = useRef(null)
  useGSAP(() => {
    const tween = gsap.to('.mq-track', { xPercent: -50, repeat: -1, duration: speed, ease: 'none' })
    ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 300, 4)
        gsap.to(tween, { timeScale: self.direction * (1 + v), duration: 0.3, overwrite: true })
        gsap.to(tween, { timeScale: self.direction, duration: 1, delay: 0.3 })
      },
    })
  }, { scope: root })
  const row = [...items, ...items]
  return (
    <div ref={root} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="mq-track inline-flex">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 pr-8">
            <span className={i % 2 ? 'outline-text' : ''}>{t}</span>
            <span className="text-clay text-[.5em]">✺</span>
          </span>
        ))}
      </div>
    </div>
  )
}
