import { useRef } from 'react'
import { gsap } from '../lib/gsap'

/** 3D tilt card: children with data-depth="40" float forward in Z. */
export default function Tilt({ children, className = '', max = 12, ...rest }) {
  const el = useRef(null)
  const move = (e) => {
    const r = el.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(el.current, { rotateY: px * max, rotateX: -py * max, duration: 0.6, ease: 'power3.out', transformPerspective: 900 })
    gsap.to(el.current.querySelector('.tilt-glare'), { opacity: 0.35, x: px * 120, y: py * 120, duration: 0.6 })
  }
  const leave = () => {
    gsap.to(el.current, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1,0.5)' })
    gsap.to(el.current.querySelector('.tilt-glare'), { opacity: 0, duration: 0.6 })
  }
  return (
    <div ref={el} onMouseMove={move} onMouseLeave={leave} className={`preserve-3d relative ${className}`} {...rest}>
      {children}
      <div className="tilt-glare pointer-events-none absolute -inset-1/4 opacity-0 bg-[radial-gradient(circle,rgba(255,255,255,.6),transparent_55%)] mix-blend-overlay" />
    </div>
  )
}
