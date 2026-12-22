import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import { PAGES } from '../data'
import { TLink } from './Transition'
import Magnetic from './Magnetic'

export default function Footer() {
  const root = useRef(null)
  useGSAP(() => {
    const s = SplitText.create('.f-big', { type: 'chars', mask: 'chars', charsClass: 'char' })
    gsap.from(s.chars, {
      yPercent: 110, stagger: 0.03, ease: 'expo.out', duration: 1.2,
      scrollTrigger: { trigger: '.f-big', start: 'top 95%' },
    })
    gsap.from('.f-inner', {
      yPercent: -35, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
    })
  }, { scope: root })

  return (
    <footer ref={root} className="relative overflow-hidden bg-ink text-sand grain">
      <div className="f-inner px-6 md:px-12 pt-28 pb-10">
        <p className="uppercase tracking-[.3em] text-xs text-clay mb-6">Your next chapter</p>
        <h2 className="f-big font-display text-[15vw] leading-[.9] tracking-tight">Let’s go<em className="text-clay">.</em></h2>
        <div className="mt-16 grid md:grid-cols-3 gap-10 border-t border-sand/15 pt-10 text-sm">
          <div className="space-y-2">
            {PAGES.map((p) => (
              <TLink key={p.to} to={p.to} label={p.label} className="block w-fit opacity-70 hover:opacity-100 hover:text-clay transition">{p.label}</TLink>
            ))}
          </div>
          <div className="space-y-2 opacity-70">
            <p>24 Harbour Lane, Lisbon</p>
            <p>hello@wanderly.travel</p>
            <p>+1 (555) 012 3456</p>
          </div>
          <div className="md:text-right">
            <Magnetic>
              <TLink to="/contact" label="Contact" data-cursor="Go" className="inline-flex w-36 h-36 rounded-full bg-clay text-white items-center justify-center font-display italic text-xl">Plan a trip</TLink>
            </Magnetic>
          </div>
        </div>
        <div className="mt-14 flex justify-between text-xs opacity-50">
          <span>© {new Date().getFullYear()} Wanderly Travel Co.</span>
          <span>Made with GSAP</span>
        </div>
      </div>
    </footer>
  )
}
