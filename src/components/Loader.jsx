import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { destinations, IMG } from '../data'

const pics = [destinations[0].img, destinations[2].img, destinations[5].img, IMG.alps, IMG.hero]

export default function Loader() {
  const root = useRef(null)

  useGSAP(() => {
    document.documentElement.style.overflow = 'hidden'
    const count = { v: 0 }
    const num = root.current.querySelector('.l-num')
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = ''
        root.current && (root.current.style.display = 'none')
      },
    })
    tl.from('.l-word span', { yPercent: 110, stagger: 0.05, duration: 0.8, ease: 'expo.out' })
      .to(count, { v: 100, duration: 1.9, ease: 'power2.inOut', onUpdate: () => { num.textContent = Math.round(count.v) } }, 0)
      .to('.l-bar', { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0)
      .fromTo('.l-pic', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.5, stagger: 0.32, ease: 'expo.out' }, 0.1)
      .to('.l-word span', { yPercent: -110, stagger: 0.03, duration: 0.5, ease: 'power3.in' }, 2.1)
      .to('.l-meta', { opacity: 0, duration: 0.3 }, 2.1)
      .to('.l-pics', { scale: 2.6, duration: 0.9, ease: 'expo.inOut' }, 2.15)
      .to('.l-panel', { yPercent: -100, duration: 0.9, stagger: 0.06, ease: 'expo.inOut' }, 2.35)
  }, { scope: root })

  return (
    <div ref={root} className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 flex">
        {[0, 1, 2, 3].map((i) => <div key={i} className="l-panel flex-1 bg-ink" />)}
      </div>
      <div className="l-pics absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[240px] md:w-[220px] md:h-[300px]">
        {pics.map((p, i) => (
          <img key={i} src={p} alt="" className="l-pic absolute inset-0 w-full h-full object-cover rounded-md" />
        ))}
      </div>
      <div className="absolute inset-x-0 top-[18%] flex justify-center overflow-hidden">
        <h1 className="l-word font-display text-sand text-6xl md:text-8xl italic flex">
          {'Wanderly'.split('').map((c, i) => <span key={i} className="inline-block">{c}</span>)}
        </h1>
      </div>
      <div className="l-meta absolute bottom-10 left-6 right-6 md:left-12 md:right-12 text-sand">
        <div className="flex justify-between items-end mb-4 text-xs uppercase tracking-[.3em]">
          <span>Packing your bags</span>
          <span className="font-display text-6xl md:text-8xl tracking-normal"><span className="l-num">0</span>%</span>
        </div>
        <div className="l-bar h-px bg-sand origin-left scale-x-0" />
      </div>
    </div>
  )
}
