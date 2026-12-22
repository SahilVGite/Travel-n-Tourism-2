import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export default function Magnetic({ children, strength = 0.4, className = '' }) {
  const el = useRef(null)
  useEffect(() => {
    const node = el.current
    const x = gsap.quickTo(node, 'x', { duration: 0.8, ease: 'elastic.out(1,0.4)' })
    const y = gsap.quickTo(node, 'y', { duration: 0.8, ease: 'elastic.out(1,0.4)' })
    const move = (e) => {
      const r = node.getBoundingClientRect()
      x((e.clientX - r.left - r.width / 2) * strength)
      y((e.clientY - r.top - r.height / 2) * strength)
    }
    const leave = () => { x(0); y(0) }
    node.addEventListener('mousemove', move)
    node.addEventListener('mouseleave', leave)
    return () => { node.removeEventListener('mousemove', move); node.removeEventListener('mouseleave', leave) }
  }, [strength])
  return <div ref={el} className={`inline-block ${className}`}>{children}</div>
}
