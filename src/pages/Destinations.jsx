import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, Flip, ScrollTrigger, useGSAP } from '../lib/gsap'
import { initCommon } from '../lib/anim'
import { destinations } from '../data'
import Tilt from '../components/Tilt'
import Magnetic from '../components/Magnetic'
import { TLink } from '../components/Transition'

// A simple sample itinerary that scales with trip length.
const plan = (d) => [
  ['Day 1', `Arrive in ${d.name}, private transfer and welcome dinner`],
  ['Day 2', 'Guided half-day with a local host, afternoon free'],
  [`Days 3–${d.days - 1}`, 'Signature experiences, hidden spots and slow mornings'],
  [`Day ${d.days}`, 'Breakfast, souvenir stop and transfer to the airport'],
]

const REGIONS = ['All', ...new Set(destinations.map((d) => d.region))]
const featured = [destinations[1], destinations[5], destinations[6], destinations[9]]

export default function Destinations() {
  const root = useRef(null)
  const flipState = useRef(null)
  const [region, setRegion] = useState('All')
  const [active, setActive] = useState(null)

  const openTrip = (d) => {
    setActive(d)
    window.__lenis?.stop()
    requestAnimationFrame(() => {
      gsap.timeline()
        .fromTo('.trip-bg', { opacity: 0 }, { opacity: 1, duration: 0.4 })
        .fromTo('.trip-panel', { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: 'expo.out' }, 0)
        .from('.trip-img img', { scale: 1.3, duration: 1.2, ease: 'expo.out' }, 0.1)
        .from('.trip-anim', { y: 40, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out' }, 0.25)
    })
  }
  const closeTrip = () => {
    gsap.timeline({ onComplete: () => { setActive(null); window.__lenis?.start() } })
      .to('.trip-panel', { xPercent: 100, duration: 0.5, ease: 'power3.in' })
      .to('.trip-bg', { opacity: 0, duration: 0.3 }, '-=0.2')
  }

  const pick = (r) => {
    if (r === region) return
    flipState.current = Flip.getState(root.current.querySelectorAll('.dest-card'))
    setRegion(r)
  }

  // Animate the grid from its old layout to the new one after React re-renders.
  useLayoutEffect(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, {
      duration: 0.8, ease: 'power3.inOut', stagger: 0.03, absolute: true, scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.3 }),
      onComplete: () => ScrollTrigger.refresh(),
    })
    flipState.current = null
  }, [region])

  useGSAP(() => {
    gsap.from('.dest-card', {
      y: 100, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: '.dest-grid', start: 'top 85%' },
    })

    // Featured: text column pinned while images scroll; each image swaps the copy.
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      ScrollTrigger.create({ trigger: '.feat', start: 'top top', end: 'bottom bottom', pin: '.feat-left' })
    })
    gsap.utils.toArray('.feat-img').forEach((img, i) => {
      ScrollTrigger.create({
        trigger: img, start: 'top center', end: 'bottom center',
        onToggle: (self) => {
          if (!self.isActive) return
          gsap.to('.feat-copy', { yPercent: (-100 / featured.length) * i, duration: 0.8, ease: 'expo.out' })
          root.current.querySelector('.feat-num').textContent = `0${i + 1}`
        },
      })
      gsap.fromTo(img.querySelector('img'), { scale: 1.3 }, {
        scale: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'center center', scrub: true },
      })
    })

    initCommon(root.current)
  }, { scope: root })

  return (
    <div ref={root}>
      <section className="px-6 md:px-12 pt-40 pb-16">
        <p data-fade data-hero className="uppercase tracking-[.35em] text-xs text-clay mb-6">(02) — Destinations</p>
        <h1 data-chars className="font-display text-[15vw] md:text-[10vw] leading-[.9] tracking-tight">Pick a <em>place</em></h1>
        <p data-split data-hero className="mt-8 max-w-xl text-lg opacity-75">Twelve hand-picked destinations, each with a ready-made itinerary you can shape to your pace.</p>
      </section>

      <section className="px-6 md:px-12 pb-32">
        <div data-fade className="flex flex-wrap gap-3 mb-12">
          {REGIONS.map((r) => (
            <button key={r} onClick={() => pick(r)}
              className={`px-6 py-3 rounded-full border text-sm uppercase tracking-widest transition-colors duration-300 ${r === region ? 'bg-ink text-sand border-ink' : 'border-ink/20 hover:border-ink'}`}>
              {r}
            </button>
          ))}
        </div>
        <div className="dest-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((d) => (
            <div key={d.name} className={`dest-card ${region === 'All' || region === d.region ? '' : 'hidden'}`} style={{ perspective: '1000px' }}>
              <Tilt className="group rounded-2xl overflow-hidden bg-ink text-white aspect-[4/5] cursor-pointer" data-cursor="View"
                role="button" tabIndex={0} aria-label={`View ${d.name} trip`}
                onClick={() => openTrip(d)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openTrip(d))}>
                <img src={d.img} alt={d.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-ink/50 text-white backdrop-blur text-xs" style={{ transform: 'translateZ(40px)' }}>{d.days} days</div>
                <div className="absolute bottom-0 inset-x-0 p-6" style={{ transform: 'translateZ(70px)' }}>
                  <p className="text-xs uppercase tracking-widest opacity-70">{d.country} · {d.region}</p>
                  <h3 className="font-display text-4xl mt-1">{d.name}</h3>
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-700">
                    <p className="overflow-hidden text-sm opacity-85 mt-2">{d.blurb}</p>
                  </div>
                  <div className="mt-4 flex justify-between items-center border-t border-white/20 pt-4">
                    <span className="text-sm">from <strong className="text-lg">${d.price}</strong></span>
                    <span className="flex items-center gap-2 text-xs uppercase tracking-widest">
                      <span className="opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">View trip</span>
                      <span className="w-10 h-10 rounded-full bg-clay flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
                    </span>
                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </section>

      {active && (
        <div className="fixed inset-0 z-[95]" data-lenis-prevent>
          <div className="trip-bg absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={closeTrip} data-cursor="Close" />
          <aside className="trip-panel absolute right-0 top-0 h-full w-full md:w-[min(640px,92vw)] bg-sand overflow-y-auto">
            <div className="trip-img relative h-[42vh] overflow-hidden">
              <img src={active.img} alt={active.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <button onClick={closeTrip} aria-label="Close" className="absolute top-5 right-5 w-12 h-12 rounded-full bg-sand text-ink text-xl hover:rotate-90 transition-transform duration-500">✕</button>
              <div className="absolute bottom-6 left-6 md:left-10 text-white">
                <p className="trip-anim text-xs uppercase tracking-[.3em] opacity-80">{active.country} · {active.region}</p>
                <h2 className="trip-anim font-display text-5xl md:text-6xl mt-1">{active.name}</h2>
              </div>
            </div>
            <div className="p-6 md:p-10">
              <p className="trip-anim text-lg opacity-80">{active.blurb}</p>
              <div className="trip-anim grid grid-cols-3 gap-4 mt-8 py-6 border-y border-ink/10">
                <div><p className="text-xs uppercase tracking-widest opacity-50">Duration</p><p className="font-display text-3xl mt-1">{active.days} days</p></div>
                <div><p className="text-xs uppercase tracking-widest opacity-50">From</p><p className="font-display text-3xl mt-1">${active.price}</p></div>
                <div><p className="text-xs uppercase tracking-widest opacity-50">Group</p><p className="font-display text-3xl mt-1">≤ 12</p></div>
              </div>
              <h3 className="trip-anim font-display text-3xl mt-10 mb-5">Sample itinerary</h3>
              <ol className="space-y-4">
                {plan(active).map(([day, text]) => (
                  <li key={day} className="trip-anim flex gap-5">
                    <span className="shrink-0 w-24 text-sm text-clay font-semibold pt-0.5">{day}</span>
                    <span className="opacity-80">{text}</span>
                  </li>
                ))}
              </ol>
              <div className="trip-anim mt-10 flex flex-wrap items-center gap-6">
                <Magnetic>
                  <TLink to={`/contact?to=${encodeURIComponent(active.name)}`} label="Contact" onClick={() => window.__lenis?.start()}
                    className="inline-block px-10 py-5 rounded-full bg-ink text-sand uppercase tracking-widest text-sm hover:bg-clay transition-colors">
                    Book this trip →
                  </TLink>
                </Magnetic>
                <span className="text-sm opacity-60">Free changes up to 30 days before departure</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      <section className="feat bg-ink text-sand grid md:grid-cols-2">
        <div className="feat-left h-screen flex flex-col justify-center px-6 md:px-12 py-20">
          <p className="uppercase tracking-[.35em] text-xs text-clay mb-6">Editor’s picks · <span className="feat-num">01</span>/04</p>
          <div className="h-[15rem] overflow-hidden">
            <div className="feat-copy">
              {featured.map((d) => (
                <div key={d.name} className="h-[15rem]">
                  <h2 className="font-display text-6xl md:text-7xl">{d.name}</h2>
                  <p className="mt-5 max-w-sm opacity-75">{d.blurb}</p>
                  <p className="mt-5 text-sm uppercase tracking-widest">{d.days} days · from ${d.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="px-6 md:px-12 py-[20vh] space-y-[20vh]">
          {featured.map((d) => (
            <div key={d.name} className="feat-img aspect-[3/4] overflow-hidden rounded-2xl">
              <img src={d.img} alt={d.name} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
