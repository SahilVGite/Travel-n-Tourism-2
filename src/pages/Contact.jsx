import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap'
import { initCommon } from '../lib/anim'
import { IMG } from '../data'
import Magnetic from '../components/Magnetic'

const faqs = [
  ['How far ahead should I book?', 'Three to six months is ideal for peak seasons, but we regularly plan trips with only a few weeks’ notice.'],
  ['Can you plan for families or groups?', 'Yes. We design for solo travellers, couples, families and private groups of up to 30.'],
  ['What does the planning fee include?', 'Every consultation, the full itinerary, all bookings and 24/7 support while you travel.'],
  ['Is my trip flexible?', 'Most itineraries can be changed free of charge up to 30 days before departure.'],
]
const offices = [['Lisbon', 'Europe'], ['Kyoto', 'Asia'], ['Cusco', 'Americas'], ['Reykjavík', 'Nordics']]

export default function Contact() {
  const root = useRef(null)
  const [sent, setSent] = useState(false)
  const [params] = useSearchParams()
  const [openFaq, setOpenFaq] = useState(-1)

  useGSAP(() => {
    gsap.from('.c-field', { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out', delay: window.__introDelay + 0.4 })
    gsap.fromTo('.c-img', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.6, ease: 'expo.inOut', delay: window.__introDelay })
    gsap.utils.toArray('.pin').forEach((p, i) => {
      gsap.to(p.querySelector('.pulse'), { scale: 3, opacity: 0, repeat: -1, duration: 1.8, ease: 'power2.out', delay: i * 0.4 })
    })
    initCommon(root.current)
  }, { scope: root })

  const toggleFaq = (i) => {
    const items = root.current.querySelectorAll('.faq-body')
    items.forEach((el, j) => {
      gsap.to(el, { height: j === i && openFaq !== i ? 'auto' : 0, duration: 0.6, ease: 'expo.inOut' })
    })
    setOpenFaq(openFaq === i ? -1 : i)
  }

  const submit = (e) => {
    e.preventDefault()
    gsap.timeline()
      .to('.c-form', { opacity: 0, y: -30, duration: 0.5, ease: 'power3.in' })
      .add(() => setSent(true))
      .from('.c-thanks > *', { y: 60, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'expo.out' }, '+=0.05')
  }

  return (
    <div ref={root}>
      <section className="px-6 md:px-12 pt-40 pb-24 grid lg:grid-cols-2 gap-16">
        <div>
          <p data-fade data-hero className="uppercase tracking-[.35em] text-xs text-clay mb-6">(06) — Contact</p>
          <h1 data-chars className="font-display text-[15vw] md:text-[8vw] leading-[.9] tracking-tight">Say <em>hello</em></h1>
          <p data-split data-hero className="mt-6 max-w-md opacity-75">Tell us a little about the trip you’re dreaming of. A travel designer will reply within one working day.</p>

          {!sent ? (
            <form className="c-form mt-14 space-y-8" onSubmit={submit}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="c-field field relative"><input id="n" placeholder=" " required /><label htmlFor="n">Your name</label><span className="bar" /></div>
                <div className="c-field field relative"><input id="e" type="email" placeholder=" " required /><label htmlFor="e">Email</label><span className="bar" /></div>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="c-field field relative"><input id="w" placeholder=" " defaultValue={params.get('to') || ''} /><label htmlFor="w">Where to?</label><span className="bar" /></div>
                <div className="c-field field relative"><input id="t" placeholder=" " /><label htmlFor="t">When?</label><span className="bar" /></div>
              </div>
              <div className="c-field field relative"><textarea id="m" rows="4" placeholder=" " /><label htmlFor="m">Tell us more</label><span className="bar" /></div>
              <div className="c-field pt-4">
                <Magnetic>
                  <button type="submit" className="group relative overflow-hidden px-12 py-5 rounded-full bg-ink text-sand uppercase tracking-widest text-sm">
                    <span className="absolute inset-0 bg-clay translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] rounded-full" />
                    <span className="relative">Send enquiry →</span>
                  </button>
                </Magnetic>
              </div>
            </form>
          ) : (
            <div className="c-thanks mt-14">
              <div className="w-20 h-20 rounded-full bg-clay text-white flex items-center justify-center text-3xl">✓</div>
              <h2 className="mt-8 font-display text-5xl">Bags half-packed.</h2>
              <p className="mt-4 opacity-75 max-w-sm">Thanks for reaching out — we’ll be in touch within one working day.</p>
            </div>
          )}
        </div>

        <div className="c-img relative rounded-3xl overflow-hidden min-h-[60vh]">
          <img src={IMG.map} alt="Map" className="absolute inset-0 w-full h-full object-cover" data-parallax="0.1" />
          <div className="absolute inset-0 bg-ink/45" />
          {[[22, 30], [64, 42], [38, 68], [78, 20]].map(([l, t], i) => (
            <div key={i} className="pin group absolute" style={{ left: `${l}%`, top: `${t}%` }} data-cursor={offices[i][0]}>
              <span className="pulse absolute inset-0 rounded-full bg-clay" />
              <span className="relative block w-4 h-4 rounded-full bg-clay ring-4 ring-white/30" />
              <span className="absolute left-6 -top-1 whitespace-nowrap px-3 py-1 rounded-full bg-white text-ink text-xs opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">{offices[i][0]} studio</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 py-24 border-t border-ink/10 grid md:grid-cols-4 gap-8">
        {offices.map(([c, r]) => (
          <div key={c} data-fade className="group">
            <p className="text-xs uppercase tracking-widest text-clay">{r}</p>
            <h3 className="font-display text-4xl mt-2 transition-transform duration-500 group-hover:translate-x-3 group-hover:italic">{c}</h3>
            <p className="mt-2 opacity-60 text-sm">Mon–Fri · 9:00–18:00</p>
          </div>
        ))}
      </section>

      <section className="px-6 md:px-12 pb-32">
        <h2 data-split className="font-display text-5xl md:text-7xl mb-12">Good to <em className="text-clay">know</em></h2>
        <div className="border-t border-ink/15">
          {faqs.map(([q, a], i) => (
            <div key={q} className="border-b border-ink/15">
              <button onClick={() => toggleFaq(i)} className="w-full flex justify-between items-center py-8 text-left group">
                <span className="font-display text-2xl md:text-4xl group-hover:text-clay transition-colors">{q}</span>
                <span className={`text-3xl transition-transform duration-500 ${openFaq === i ? 'rotate-45 text-clay' : ''}`}>+</span>
              </button>
              <div className="faq-body h-0 overflow-hidden"><p className="pb-8 max-w-2xl opacity-75 text-lg">{a}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative h-[60vh] overflow-hidden">
        <img src={IMG.lake} alt="" className="absolute inset-0 w-full h-[130%] object-cover" data-parallax="0.3" />
      </section>
    </div>
  )
}
