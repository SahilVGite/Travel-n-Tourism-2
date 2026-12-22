import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { initCommon } from '../lib/anim'
import { destinations, IMG } from '../data'

const steps = [
  { k: 'Listen', img: IMG.map, v: 'A real conversation about how you like to travel — pace, budget, the trips you loved and the ones you didn’t.', pts: ['30-min discovery call', 'Travel-style profile', 'No forms, no pressure'] },
  { k: 'Design', img: destinations[2].img, v: 'A route built around you: hand-picked stays, trusted local guides and room to wander off-plan.', pts: ['Day-by-day itinerary', 'Unlimited revisions', 'Every booking handled'] },
  { k: 'Travel', img: IMG.hike, v: 'Go. A real human is on call 24/7, wherever you are, and plans bend when the road surprises you.', pts: ['24/7 local support', 'Live trip app', 'Free on-trip changes'] },
]

const timeline = [
  ['2009', 'Two backpackers start planning trips for friends from a Lisbon café.', IMG.travel],
  ['2013', 'Our first local guide network launches across Southeast Asia.', destinations[1].img],
  ['2017', 'Carbon-balanced travel becomes standard on every itinerary.', IMG.nature],
  ['2021', '10,000 travellers and 80 destinations later, still answering every email.', destinations[4].img],
  ['2025', 'New studios open in Kyoto, Cusco and Reykjavík.', destinations[2].img],
]

export default function About() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    // How we work: cards flip over one by one while the section is pinned.
    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '.steps-sec', start: 'top top', end: '+=220%', pin: true, scrub: 1 },
      })
      gsap.utils.toArray('.flip-card').forEach((card, i) => {
        tl.to(card, { rotateY: 180, duration: 1, ease: 'power2.inOut' }, i * 0.8)
          .to(card, { z: 40, duration: 0.5, yoyo: true, repeat: 1, ease: 'power1.inOut' }, i * 0.8)
      })
      tl.to('.steps-bar', { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
    })
    mm.add('(max-width: 767px)', () => {
      gsap.utils.toArray('.flip-card').forEach((card) => {
        gsap.to(card, { rotateY: 180, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: card, start: 'top 55%' } })
      })
    })

    // Our story: horizontal timeline, years fill in as they pass the centre.
    const track = root.current.querySelector('.story-track')
    const dist = () => track.scrollWidth - window.innerWidth
    const hTween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.story', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
    })
    gsap.to('.story-bar', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: '.story', start: 'top top', end: () => '+=' + dist(), scrub: true },
    })
    gsap.utils.toArray('.story-item').forEach((item) => {
      const st = { trigger: item, containerAnimation: hTween, start: 'left 80%', end: 'left 35%', scrub: true }
      gsap.fromTo(item.querySelector('.story-fill'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: st })
      gsap.fromTo(item.querySelector('.story-img'), { clipPath: 'inset(15% 15% 15% 15% round 16px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'none', scrollTrigger: st })
      gsap.fromTo(item.querySelector('img'), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: st })
    })

    initCommon(root.current)
  }, { scope: root })

  return (
    <div ref={root}>
      <section className="px-6 md:px-12 pt-40 pb-24">
        <p data-fade data-hero className="uppercase tracking-[.35em] text-xs text-clay mb-6">(04) — About us</p>
        <h1 data-chars className="font-display text-[14vw] md:text-[9vw] leading-[.9] tracking-tight">Born to <em>roam</em></h1>
        <div className="mt-20 grid md:grid-cols-12 gap-6 items-end">
          <div data-reveal className="md:col-span-7 aspect-[16/11] overflow-hidden rounded-2xl">
            <img src={IMG.travel} alt="Traveller" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-5 space-y-10">
            <p data-split className="text-xl leading-relaxed">Wanderly began with a simple idea: the best trips are designed by people who have actually been there. Sixteen years later, that’s still how we work.</p>
            <div data-reveal className="aspect-square w-2/3 overflow-hidden rounded-2xl ml-auto">
              <img src={IMG.nature} alt="" className="w-full h-full object-cover" data-parallax="0.15" />
            </div>
          </div>
        </div>
      </section>

      <section className="steps-sec relative min-h-screen bg-ink text-sand grain px-6 md:px-12 pt-28 pb-12 flex flex-col justify-center overflow-hidden">
        <div className="flex flex-wrap justify-between items-end gap-6 mb-10">
          <div>
            <p className="uppercase tracking-[.35em] text-xs text-clay mb-4">How we work</p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">Three steps to <em className="text-clay">anywhere</em></h2>
          </div>
          <div className="w-full md:w-72">
            <p className="opacity-70 text-sm mb-3">Scroll to turn each card over.</p>
            <div className="h-px bg-sand/20"><div className="steps-bar h-full bg-clay origin-left scale-x-0" /></div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 md:gap-6" style={{ perspective: '1600px' }}>
          {steps.map((s, i) => (
            <div key={s.k} className="flip-card relative h-[56vh] min-h-[360px] preserve-3d">
              <div className="absolute inset-0 rounded-2xl overflow-hidden [backface-visibility:hidden]">
                <img src={s.img} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/30" />
                <span className="absolute top-5 left-6 font-display text-8xl leading-none text-white/90">0{i + 1}</span>
                <h3 className="absolute bottom-6 left-6 font-display text-5xl text-white">{s.k}</h3>
              </div>
              <div className="absolute inset-0 rounded-2xl bg-clay text-white p-7 md:p-8 flex flex-col [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="flex justify-between items-start">
                  <h3 className="font-display text-5xl">{s.k}</h3>
                  <span className="font-mono text-sm opacity-80">0{i + 1}/03</span>
                </div>
                <p className="mt-5 text-lg leading-relaxed opacity-95">{s.v}</p>
                <ul className="mt-auto space-y-3 border-t border-white/30 pt-5 text-sm">
                  {s.pts.map((p) => <li key={p} className="flex gap-3"><span>✺</span>{p}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="story relative h-screen overflow-hidden bg-sand">
        <div className="absolute top-24 md:top-28 left-6 md:left-12 right-6 md:right-12 flex flex-wrap justify-between items-end gap-4">
          <div>
            <p className="uppercase tracking-[.35em] text-xs text-clay mb-4">Our story</p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">Sixteen years <em className="text-clay">on the road</em></h2>
          </div>
          <p className="max-w-xs opacity-60 text-sm">From a café table in Lisbon to studios on four continents.</p>
        </div>
        <div className="story-track absolute left-0 top-[30%] md:top-[29%] flex items-start gap-10 md:gap-16 pl-6 md:pl-12 pr-[25vw]">
          {timeline.map(([y, t, img], i) => (
            <div key={y} className={`story-item shrink-0 w-[72vw] md:w-[min(34vw,52vh)] ${i % 2 ? 'mt-[5vh]' : ''}`}>
              <div className="relative font-display text-[min(20vw,11vh)] md:text-[min(8vw,12vh)] leading-[.95]">
                <span className="outline-text">{y}</span>
                <span className="story-fill absolute inset-0 text-clay">{y}</span>
              </div>
              <div className="story-img mt-3 h-[28vh] overflow-hidden">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
              <p className="mt-3 text-sm md:text-base opacity-80 max-w-sm leading-snug">{t}</p>
            </div>
          ))}
        </div>
        <div className="absolute bottom-6 left-6 md:left-12 right-6 md:right-12 h-px bg-ink/15"><div className="story-bar h-full bg-clay origin-left scale-x-0" /></div>
      </section>

      <section className="px-6 md:px-12 pb-32 grid md:grid-cols-3 gap-6">
        {[['Small groups', 'Never more than 12 travellers, so every place still feels personal.'],
          ['Local first', '92% of your spend stays with local guides, hosts and businesses.'],
          ['Always on', 'A real human on call 24/7, wherever in the world you are.']].map(([t, d]) => (
          <div key={t} data-fade className="group p-10 rounded-2xl border border-ink/15 hover:bg-ink hover:text-sand transition-colors duration-500">
            <div className="w-12 h-12 rounded-full bg-clay mb-8 transition-transform duration-700 group-hover:scale-[1.6] group-hover:rotate-180" />
            <h3 className="font-display text-3xl">{t}</h3>
            <p className="mt-3 opacity-70">{d}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
