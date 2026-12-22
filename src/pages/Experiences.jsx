import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { initCommon } from '../lib/anim'
import { experiences, IMG } from '../data'

export default function Experiences() {
  const root = useRef(null)

  useGSAP(() => {
    // Hero image revealed through an expanding circle.
    gsap.fromTo('.xp-hero-img', { clipPath: 'circle(0% at 50% 50%)' }, {
      clipPath: 'circle(100% at 50% 50%)', duration: 1.8, ease: 'expo.inOut', delay: window.__introDelay,
    })
    gsap.to('.xp-hero-img img', {
      scale: 1.25, yPercent: 10, ease: 'none',
      scrollTrigger: { trigger: '.xp-hero', start: 'top top', end: 'bottom top', scrub: true },
    })

    // Stacked cards: each pins and recedes in 3D as the next slides over it.
    const cards = gsap.utils.toArray('.stack-card')
    cards.forEach((card, i) => {
      const next = cards[i + 1]
      if (!next) return
      gsap.to(card.querySelector('.stack-inner'), {
        scale: 0.88, rotateX: 10, filter: 'brightness(0.5)', ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
      })
    })

    // Hover list: a floating preview follows the cursor.
    const preview = root.current.querySelector('.hover-preview')
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' })
    const list = root.current.querySelector('.hover-list')
    const onMove = (e) => { xTo(e.clientX); yTo(e.clientY) }
    list.addEventListener('mousemove', onMove)

    initCommon(root.current)
    return () => list.removeEventListener('mousemove', onMove)
  }, { scope: root })

  const show = (i) => {
    const imgs = root.current.querySelectorAll('.hover-preview img')
    gsap.to('.hover-preview', { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out' })
    imgs.forEach((img, j) => gsap.to(img, { opacity: j === i ? 1 : 0, scale: j === i ? 1 : 1.2, duration: 0.6 }))
  }
  const hide = () => gsap.to('.hover-preview', { scale: 0.3, opacity: 0, duration: 0.4 })

  return (
    <div ref={root}>
      <section className="xp-hero relative h-screen overflow-hidden bg-ink text-sand">
        <div className="xp-hero-img absolute inset-0">
          <img src={IMG.mountains} alt="Mountains" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/40" />
        </div>
        <div className="relative h-full flex flex-col justify-end px-6 md:px-12 pb-16">
          <p data-fade data-hero className="uppercase tracking-[.35em] text-xs text-clay mb-6">(03) — Experiences</p>
          <h1 data-chars className="font-display text-[15vw] md:text-[10vw] leading-[.9] tracking-tight">
            Live it, <em className="text-clay">fully</em>
          </h1>
          <p data-split data-hero className="mt-6 max-w-md text-lg opacity-85">Five ways to travel, each led by people who call these places home.</p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-32">
        <p data-fill className="font-display text-3xl md:text-5xl leading-snug max-w-5xl">
          Every experience is led by locals who know the hidden trail, the quiet cove and the family kitchen that never made it online.
        </p>
      </section>

      <section className="bg-ink" style={{ perspective: '1200px' }}>
        {experiences.map((x, i) => (
          <div key={x.title} className="stack-card sticky top-0 h-screen flex items-center justify-center px-4 md:px-12">
            <div className="stack-inner relative w-full h-[80vh] rounded-3xl overflow-hidden text-white origin-center will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
              <img src={x.img} alt={x.title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
              <div className="relative h-full flex flex-col justify-between p-8 md:p-14">
                <div className="flex justify-between text-sm uppercase tracking-widest">
                  <span className="px-4 py-2 rounded-full border border-white/40">{x.tag}</span>
                  <span className="font-mono">0{i + 1} / 0{experiences.length}</span>
                </div>
                <div>
                  <h2 className="font-display text-6xl md:text-9xl">{x.title}</h2>
                  <p className="mt-4 max-w-md text-lg opacity-85">{x.text}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="px-6 md:px-12 py-32">
        <h2 data-split className="font-display text-5xl md:text-7xl mb-16">Signature <em className="text-clay">moments</em></h2>
        <ul className="hover-list border-t border-ink/15" onMouseLeave={hide}>
          {experiences.map((x, i) => (
            <li key={x.title} onMouseEnter={() => show(i)} data-cursor="Explore"
              className="group relative flex items-center justify-between py-8 md:py-10 border-b border-ink/15 overflow-hidden">
              <span className="absolute inset-0 bg-ink origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)]" />
              <span className="relative font-display text-4xl md:text-7xl transition-all duration-500 group-hover:text-sand group-hover:translate-x-6 group-hover:italic">{x.title}</span>
              <span className="relative text-sm uppercase tracking-widest transition-colors duration-500 group-hover:text-clay pr-4">{x.tag}</span>
            </li>
          ))}
        </ul>
        <div className="hover-preview pointer-events-none fixed left-0 top-0 z-50 w-64 h-80 -ml-32 -mt-40 rounded-xl overflow-hidden opacity-0 scale-50">
          {experiences.map((x) => (
            <img key={x.title} src={x.img} alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          ))}
        </div>
      </section>
    </div>
  )
}
