import { useRef } from 'react'
import { gsap, useGSAP, introDelay } from '../lib/gsap'
import { initCommon } from '../lib/anim'
import { destinations, IMG, VIDEO } from '../data'
import { TLink } from '../components/Transition'
import Magnetic from '../components/Magnetic'
import Marquee from '../components/Marquee'
import Tilt from '../components/Tilt'

const ring = destinations.slice(0, 10)

export default function Home() {
  const root = useRef(null)

  useGSAP(() => {
    const d = introDelay()

    // Hero: image zooms out on load, then parallaxes away on scroll.
    gsap.from('.hero-img', { scale: 1.5, duration: 2.2, ease: 'expo.out', delay: d - 0.6 })
    gsap.to('.hero-img-wrap', {
      yPercent: 30, scale: 1.1, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to('.hero-title', {
      yPercent: -60, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    })

    // Video seen through the letters; letters zoom through to reveal it fully.
    gsap.timeline({
      scrollTrigger: { trigger: '.vmask', start: 'top top', end: '+=220%', pin: true, scrub: 1 },
    })
      .to('.vmask-word', { scale: 1.05, duration: 0.2 })
      .to('.vmask-overlay', { scale: 14, duration: 1, ease: 'power2.in' })
      .to('.vmask-overlay', { opacity: 0, duration: 0.25 }, '-=0.3')
      .from('.vmask-caption > *', { y: 60, opacity: 0, stagger: 0.1, duration: 0.4 })

    // Horizontal pinned destinations.
    const track = root.current.querySelector('.h-track')
    const dist = () => track.scrollWidth - window.innerWidth
    const hTween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.h-sec', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
    })
    gsap.utils.toArray('.h-card').forEach((card) => {
      gsap.fromTo(card.querySelector('img'), { xPercent: -10 }, {
        xPercent: 10, ease: 'none',
        scrollTrigger: { trigger: card, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true },
      })
      gsap.from(card.querySelector('.h-name'), {
        yPercent: 100, opacity: 0, duration: 0.8, ease: 'expo.out',
        scrollTrigger: { trigger: card, containerAnimation: hTween, start: 'left 75%' },
      })
    })
    gsap.to('.h-progress', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: '.h-sec', start: 'top top', end: () => '+=' + dist(), scrub: true },
    })

    // 3D ring carousel driven by scroll.
    gsap.timeline({
      scrollTrigger: { trigger: '.ring-sec', start: 'top top', end: '+=300%', pin: true, scrub: 1 },
    })
      .fromTo('.ring', { rotateY: 0, rotateX: -10 }, { rotateY: -360, rotateX: 4, ease: 'none' })
      .fromTo('.ring-title', { scale: 0.7, opacity: 0.2 }, { scale: 1, opacity: 1, ease: 'none' }, 0)

    // Mouse adds an extra tilt to the ring stage.
    const stage = root.current.querySelector('.ring-stage')
    const rx = gsap.quickTo(stage, 'rotateX', { duration: 1, ease: 'power3' })
    const ry = gsap.quickTo(stage, 'rotateY', { duration: 1, ease: 'power3' })
    const onMove = (e) => {
      rx((e.clientY / window.innerHeight - 0.5) * -12)
      ry((e.clientX / window.innerWidth - 0.5) * 16)
    }
    const ringSec = root.current.querySelector('.ring-sec')
    ringSec.addEventListener('mousemove', onMove)

    // Image clipped inside text, background drifts and text scales.
    gsap.timeline({
      scrollTrigger: { trigger: '.tmask', start: 'top top', end: '+=150%', pin: true, scrub: 1 },
    })
      .fromTo('.tmask-word', { backgroundPosition: '50% 0%', scale: 0.75, letterSpacing: '0.2em' },
        { backgroundPosition: '50% 100%', scale: 1, letterSpacing: '-0.02em', ease: 'none' })
      .from('.tmask-sub', { opacity: 0, y: 40, duration: 0.3 }, 0.6)

    // Image expands from a small window to full bleed.
    gsap.timeline({
      scrollTrigger: { trigger: '.expand', start: 'top top', end: '+=160%', pin: true, scrub: 1 },
    })
      .fromTo('.expand-media', { clipPath: 'inset(28% 32% 28% 32% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' })
      .fromTo('.expand-media img', { scale: 1.4 }, { scale: 1, ease: 'none' }, 0)
      .fromTo('.expand-l', { xPercent: 0 }, { xPercent: -120, ease: 'none' }, 0)
      .fromTo('.expand-r', { xPercent: 0 }, { xPercent: 120, ease: 'none' }, 0)
      .from('.expand-copy > *', { y: 80, opacity: 0, stagger: 0.1, duration: 0.3 }, 0.7)

    initCommon(root.current)
    return () => ringSec.removeEventListener('mousemove', onMove)
  }, { scope: root })

  return (
    <div ref={root}>
      {/* HERO */}
      <section className="hero relative h-[100svh] overflow-hidden bg-ink text-sand">
        <div className="hero-img-wrap absolute inset-0">
          <img src={IMG.hero} alt="Tropical beach" className="hero-img w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/80" />
        </div>
        <div className="hero-title relative h-full flex flex-col justify-end px-6 md:px-12 pb-16">
          <p data-fade data-hero className="uppercase tracking-[.35em] text-xs mb-6">Curated journeys since 2009</p>
          <h1 data-chars className="font-display text-[17vw] md:text-[13vw] leading-[.85] tracking-tight">
            Wander <em className="text-clay">beyond</em>
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <p data-split data-hero className="max-w-md text-lg opacity-85">
              Handcrafted trips to the planet’s most breathtaking corners — planned by people who’ve stood there.
            </p>
            <div data-fade data-hero className="flex items-center gap-3 text-xs uppercase tracking-[.3em]">
              <span className="block w-px h-12 bg-sand/60 origin-top animate-pulse" /> Scroll to explore
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STATEMENT */}
      <section className="px-6 md:px-12 py-32 md:py-44">
        <p className="uppercase tracking-[.3em] text-xs text-clay mb-10">(01) — Our philosophy</p>
        <p data-fill className="font-display text-4xl md:text-6xl leading-[1.15] max-w-6xl">
          We believe travel should feel less like a checklist and more like a story — slow mornings, unexpected detours, local hands guiding you to places no guidebook has found.
        </p>
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[['120', 'Destinations'], ['18000', 'Happy travellers'], ['16', 'Years exploring'], ['4.9', 'Average rating']].map(([n, l]) => (
            <div key={l} data-fade>
              <div className="font-display text-5xl md:text-6xl">
                {n.includes('.') ? n : <span data-counter={n}>0</span>}{n.includes('.') ? '' : '+'}
              </div>
              <div className="mt-2 text-sm uppercase tracking-widest opacity-60">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* VIDEO MASKED BY TEXT */}
      <section className="vmask relative h-screen overflow-hidden bg-ink">
        <video className="absolute inset-0 w-full h-full object-cover" src={VIDEO} poster={IMG.nature} autoPlay muted loop playsInline />
        <div className="vmask-caption absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <p className="uppercase tracking-[.35em] text-xs mb-4">Feel it before you’re there</p>
          <h3 className="font-display text-5xl md:text-7xl italic">The world is waiting</h3>
        </div>
        <div className="vmask-overlay absolute inset-0 bg-white mix-blend-screen flex items-center justify-center will-change-transform">
          <h2 className="vmask-word font-display font-black text-black text-[18vw] leading-none tracking-tight select-none">EXPLORE</h2>
        </div>
      </section>

      {/* HORIZONTAL DESTINATIONS */}
      <section className="h-sec relative h-screen overflow-hidden bg-sand">
        <div className="absolute top-24 left-6 md:left-12 right-6 md:right-12 flex justify-between items-end z-10">
          <h2 className="font-display text-4xl md:text-6xl">Trending <em className="text-clay">escapes</em></h2>
          <div className="hidden md:block w-60 h-px bg-ink/15"><div className="h-progress h-full bg-clay origin-left scale-x-0" /></div>
        </div>
        <div className="h-track absolute top-0 left-0 h-full flex items-center gap-8 pl-6 md:pl-12 pr-[20vw] pt-24">
          {destinations.slice(0, 8).map((d, i) => (
            <TLink key={d.name} to="/destinations" label="Destinations" data-cursor="View"
              className="h-card group relative shrink-0 w-[75vw] md:w-[34vw] h-[58vh] overflow-hidden rounded-2xl">
              <img src={d.img} alt={d.name} className="w-full h-full object-cover scale-125 transition-[filter] duration-700 group-hover:brightness-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute top-5 left-5 text-white/80 text-xs font-mono">0{i + 1}</div>
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <div className="overflow-hidden"><h3 className="h-name font-display text-4xl md:text-5xl">{d.name}</h3></div>
                <div className="flex justify-between mt-2 text-sm opacity-80">
                  <span>{d.country}</span><span>from ${d.price}</span>
                </div>
                <p className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mt-3 transition-all duration-700 text-sm">{d.blurb}</p>
              </div>
            </TLink>
          ))}
        </div>
      </section>

      {/* 3D RING */}
      <section className="ring-sec relative h-screen overflow-hidden bg-ink text-sand grain" style={{ perspective: '1600px' }}>
        <div className="absolute top-24 inset-x-0 flex flex-col items-center pointer-events-none z-10">
          <p className="uppercase tracking-[.35em] text-xs text-clay mb-3">Spin the globe</p>
          <h2 className="ring-title font-display text-5xl md:text-7xl text-center">10 worlds, <em className="text-clay">one trip</em></h2>
        </div>
        <div className="ring-stage absolute inset-x-0 top-[22%] bottom-0 flex items-center justify-center preserve-3d">
          <div className="ring relative w-[120px] h-[170px] md:w-[180px] md:h-[250px] preserve-3d">
            {ring.map((d, i) => (
              <div key={d.name} className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl bg-ink [backface-visibility:hidden]"
                style={{ transform: `rotateY(${(i * 360) / ring.length}deg) translateZ(min(420px, 36vw))` }}>
                <img src={d.img} alt={d.name} className="w-full h-full object-cover" />
                <span className="absolute bottom-3 left-3 text-xs uppercase tracking-widest text-white">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="py-16 border-y border-ink/10">
        <Marquee items={['Santorini', 'Kyoto', 'Bali', 'Banff', 'Iceland', 'Peru']} className="font-display text-7xl md:text-9xl" />
      </section>

      {/* IMAGE MASKED BY TEXT */}
      <section className="tmask relative h-screen overflow-hidden bg-ink flex flex-col items-center justify-center">
        <h2 className="tmask-word font-display font-black text-[22vw] leading-none bg-cover bg-clip-text text-transparent"
          style={{ backgroundImage: `url(${IMG.hero})`, backgroundSize: '120% auto' }}>
          WILD
        </h2>
        <p className="tmask-sub mt-6 max-w-md text-center text-sand/80 px-6">Peaks, glaciers and silence. Our alpine collection is built for people who want the view and the climb.</p>
      </section>

      {/* EXPERIENCE CARDS */}
      <section className="px-6 md:px-12 py-32">
        <div className="flex flex-wrap justify-between items-end gap-6 mb-16">
          <h2 data-split className="font-display text-5xl md:text-7xl max-w-2xl">Ways to travel, <em className="text-clay">your way</em></h2>
          <TLink to="/experiences" label="Experiences" className="underline underline-offset-8 hover:text-clay transition">All experiences →</TLink>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { t: 'Adventure', img: IMG.hike, n: '42 trips' },
            { t: 'Ocean', img: IMG.dive, n: '28 trips' },
            { t: 'Retreat', img: IMG.resort, n: '35 trips' },
          ].map((c) => (
            <div key={c.t} data-fade style={{ perspective: '1000px' }}>
              <Tilt className="rounded-2xl overflow-hidden aspect-[3/4] bg-ink text-white" data-cursor="Drag">
                <img src={c.img} alt={c.t} className="absolute inset-0 w-full h-full object-cover opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
                <div className="absolute bottom-6 left-6 preserve-3d" style={{ transform: 'translateZ(60px)' }}>
                  <p className="text-xs uppercase tracking-widest opacity-75">{c.n}</p>
                  <h3 className="font-display text-5xl">{c.t}</h3>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </section>

      {/* EXPANDING IMAGE */}
      <section className="expand relative h-screen overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-between px-6 md:px-12 font-display text-[11vw] leading-none pointer-events-none">
          <span className="expand-l">Go</span><span className="expand-r italic text-clay">far</span>
        </div>
        <div className="expand-media absolute inset-0 overflow-hidden">
          <img src={IMG.road} alt="Open road" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-ink/35" />
          <div className="expand-copy absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
            <h2 className="font-display text-5xl md:text-8xl">Your road starts here</h2>
            <p className="mt-5 max-w-lg opacity-85">Tell us where your heart is pulling. We’ll handle the flights, stays, guides and every detail in between.</p>
            <div className="mt-10">
              <Magnetic>
                <TLink to="/contact" label="Contact" className="inline-block px-10 py-5 rounded-full bg-clay text-white uppercase tracking-widest text-sm hover:bg-white hover:text-ink transition-colors">Start planning</TLink>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
