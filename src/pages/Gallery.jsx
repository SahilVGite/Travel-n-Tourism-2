import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { initCommon } from '../lib/anim'
import { destinations, experiences, IMG } from '../data'

const all = [...destinations.map((d) => ({ img: d.img, t: d.name })), ...experiences.map((x) => ({ img: x.img, t: x.title })), { img: IMG.map, t: 'Planning' }]
const cols = [all.filter((_, i) => i % 3 === 0), all.filter((_, i) => i % 3 === 1), all.filter((_, i) => i % 3 === 2)]

export default function Gallery() {
  const root = useRef(null)
  const [open, setOpen] = useState(null)

  useGSAP(() => {
    // Columns drift at different speeds / directions.
    gsap.utils.toArray('.g-col').forEach((col, i) => {
      gsap.fromTo(col, { yPercent: i === 1 ? 8 : 0 }, {
        yPercent: i === 1 ? -6 : -12, ease: 'none',
        scrollTrigger: { trigger: '.g-grid', start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    gsap.utils.toArray('.g-item').forEach((el) => {
      gsap.from(el, { opacity: 0, scale: 0.85, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 95%' } })
    })

    // Text cut out of a dark panel; the image behind zooms while the panel splits open.
    gsap.timeline({
      scrollTrigger: { trigger: '.g-mask', start: 'top top', end: '+=200%', pin: true, scrub: 1 },
    })
      .fromTo('.g-mask-img', { scale: 1.5 }, { scale: 1, ease: 'none', duration: 2 })
      .to('.g-mask-word', { scale: 12, ease: 'power2.in', duration: 1.2 }, 0.4)
      .to('.g-mask-word', { opacity: 0, duration: 0.4 }, 1.4)

    initCommon(root.current)
  }, { scope: root })

  const openBox = (item, e) => {
    setOpen(item)
    window.__lenis?.stop()
    const r = e.currentTarget.getBoundingClientRect()
    requestAnimationFrame(() => {
      gsap.fromTo('.lb-img',
        { x: r.left + r.width / 2 - window.innerWidth / 2, y: r.top + r.height / 2 - window.innerHeight / 2, scale: r.width / Math.min(window.innerWidth * 0.8, 900) },
        { x: 0, y: 0, scale: 1, duration: 0.9, ease: 'expo.inOut' })
      gsap.fromTo('.lb-bg', { opacity: 0 }, { opacity: 1, duration: 0.5 })
      gsap.from('.lb-title', { yPercent: 100, opacity: 0, delay: 0.6, duration: 0.6 })
    })
  }
  const closeBox = () => {
    gsap.to('.lb', { opacity: 0, duration: 0.4, onComplete: () => { setOpen(null); window.__lenis?.start() } })
  }

  return (
    <div ref={root}>
      <section className="px-6 md:px-12 pt-40 pb-20 text-center">
        <p data-fade data-hero className="uppercase tracking-[.35em] text-xs text-clay mb-6">(05) — Gallery</p>
        <h1 data-chars className="font-display text-[15vw] md:text-[10vw] leading-[.9] tracking-tight">Postcards</h1>
        <p data-split data-hero className="mt-6 max-w-lg mx-auto opacity-75">Moments our travellers brought home. Click any frame to look closer.</p>
      </section>

      <section className="g-grid px-4 md:px-12 pb-40 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 overflow-hidden">
        {cols.map((col, ci) => (
          <div key={ci} className={`g-col flex flex-col gap-4 md:gap-8 ${ci === 2 ? 'hidden md:flex' : ''}`}>
            {col.map((it, i) => (
              <button key={it.t} onClick={(e) => openBox(it, e)} data-cursor="Open"
                className={`g-item group relative overflow-hidden rounded-xl text-left ${(i + ci) % 2 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                <img src={it.img} alt={it.t} className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-110" />
                <div className="absolute inset-0 bg-ink/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute bottom-4 left-4 font-display text-2xl md:text-3xl text-white translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{it.t}</span>
              </button>
            ))}
          </div>
        ))}
      </section>

      <section className="g-mask relative h-screen overflow-hidden">
        <img src={IMG.nature} alt="" className="g-mask-img absolute inset-0 w-full h-full object-cover" />
        <div className="g-mask-word absolute inset-0 flex items-center justify-center bg-ink mix-blend-multiply">
          <h2 className="font-display font-black text-white text-[20vw] leading-none tracking-tighter">ROAM</h2>
        </div>
        <div className="absolute bottom-10 inset-x-0 text-center text-white text-xs uppercase tracking-[.35em]">Keep scrolling</div>
      </section>

      {open && (
        <div className="lb fixed inset-0 z-[95] flex items-center justify-center" onClick={closeBox} data-cursor="Close">
          <div className="lb-bg absolute inset-0 bg-ink/90 backdrop-blur" />
          <div className="lb-img relative w-[80vw] max-w-[900px] aspect-[4/3] rounded-2xl overflow-hidden">
            <img src={open.img} alt={open.t} className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-10 overflow-hidden"><h3 className="lb-title font-display text-5xl text-white">{open.t}</h3></div>
        </div>
      )}
    </div>
  )
}
