import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, useGSAP, introDelay } from '../lib/gsap'
import { PAGES } from '../data'
import { TLink } from './Transition'
import Magnetic from './Magnetic'

export default function Navbar() {
  const root = useRef(null)
  const menu = useRef(null)
  const tl = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  // Pages whose hero is a dark photo get light header text while at the top.
  const light = open || (!scrolled && ['/', '/experiences'].includes(pathname))

  useGSAP(() => {
    gsap.from('.nav-item', { yPercent: -150, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out', delay: introDelay() })

    tl.current = gsap.timeline({ paused: true })
      .set(menu.current, { visibility: 'visible' })
      .fromTo(menu.current, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 1, ease: 'expo.inOut' })
      .from('.m-link span', { yPercent: 120, rotate: 6, stagger: 0.06, duration: 0.9, ease: 'expo.out' }, 0.45)
      .from('.m-meta', { opacity: 0, y: 20, stagger: 0.08, duration: 0.6 }, 0.7)
      .to('.burger-1', { rotate: 45, y: 4, duration: 0.4 }, 0)
      .to('.burger-2', { rotate: -45, y: -4, duration: 0.4 }, 0)

    // Hide the bar on scroll down, show on scroll up.
    let last = 0
    const onScroll = () => {
      const y = window.scrollY
      gsap.to('.nav-bar', { yPercent: y > last && y > 200 ? -120 : 0, duration: 0.5, ease: 'power3.out' })
      setScrolled(y > 40)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, { scope: root })

  const toggle = () => {
    const next = !open
    setOpen(next)
    if (next) { window.__lenis?.stop(); tl.current.timeScale(1).play() }
    else { window.__lenis?.start(); tl.current.timeScale(1.6).reverse() }
  }
  const close = () => { if (open) { setOpen(false); window.__lenis?.start(); tl.current.timeScale(2).reverse() } }

  const preview = (img) => {
    const el = root.current.querySelector('.m-preview')
    gsap.timeline()
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.25, ease: 'power2.in' })
      .add(() => { el.querySelector('img').src = img })
      .to(el, { clipPath: 'inset(0 0 0% 0)', duration: 0.5, ease: 'expo.out' })
  }

  return (
    <header ref={root}>
      <div className={`nav-bar fixed top-0 inset-x-0 z-[80] flex items-center justify-between px-6 md:px-12 transition-[background-color,color,padding,box-shadow] duration-500 ${light ? 'text-white' : 'text-ink'} ${scrolled && !open ? 'py-3 bg-sand/85 backdrop-blur-md shadow-[0_1px_0_rgb(15_15_13/0.08)]' : 'py-5 bg-transparent'}`}>
        <TLink to="/" label="Home" onClick={close} className="nav-item font-display italic text-2xl md:text-3xl">Wanderly</TLink>
        <nav className="hidden lg:flex gap-8 text-sm uppercase tracking-[.2em]">
          {PAGES.slice(1).map((p) => (
            <TLink key={p.to} to={p.to} label={p.label} className="nav-item group relative overflow-hidden">
              <span className="block transition-transform duration-500 group-hover:-translate-y-full">{p.label}</span>
              <span className="absolute left-0 top-full block transition-transform duration-500 group-hover:-translate-y-full italic">{p.label}</span>
              {pathname === p.to && <span className="absolute -bottom-1 left-0 h-px w-full bg-current" />}
            </TLink>
          ))}
        </nav>
        <Magnetic className="nav-item">
          <button onClick={toggle} aria-label="Menu" className="w-12 h-12 rounded-full border border-current/40 flex flex-col items-center justify-center gap-[6px]">
            <span className="burger-1 block w-5 h-px bg-current" />
            <span className="burger-2 block w-5 h-px bg-current" />
          </button>
        </Magnetic>
      </div>

      <div ref={menu} className="fixed inset-0 z-[70] bg-ink text-sand invisible grain">
        <div className="h-full grid lg:grid-cols-[1.3fr_1fr] gap-10 px-6 md:px-12 pt-28 pb-10">
          <ul className="flex flex-col justify-center">
            {PAGES.map((p, i) => (
              <li key={p.to} className="m-link overflow-hidden" onMouseEnter={() => preview(p.img)}>
                <TLink to={p.to} label={p.label} onClick={close} className="group flex items-baseline gap-5">
                  <span className="inline-block text-xs text-clay font-mono">0{i + 1}</span>
                  <span className="inline-block font-display text-5xl md:text-7xl leading-[1.1] transition-all duration-500 group-hover:italic group-hover:translate-x-4 group-hover:text-clay">{p.label}</span>
                </TLink>
              </li>
            ))}
          </ul>
          <div className="hidden lg:flex flex-col justify-center gap-8">
            <div className="m-preview m-meta aspect-[4/5] max-h-[55vh] overflow-hidden rounded-xl" style={{ clipPath: 'inset(0 0 0% 0)' }}>
              <img src={PAGES[0].img} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="m-meta text-sm opacity-60">hello@wanderly.travel · +1 (555) 012 3456</div>
          </div>
        </div>
      </div>
    </header>
  )
}
