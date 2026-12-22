import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../lib/gsap'

const Ctx = createContext({ go: () => {} })
export const usePageTransition = () => useContext(Ctx)

export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const overlay = useRef(null)
  const busy = useRef(false)
  const [label, setLabel] = useState('')

  const go = useCallback((to, name = '') => {
    if (busy.current || to === pathname) return
    busy.current = true
    setLabel(name)
    const el = overlay.current
    const panels = el.querySelectorAll('.t-panel')
    const text = el.querySelector('.t-label')
    window.__lenis?.stop()

    gsap.timeline({ defaults: { ease: 'power4.inOut' } })
      .set(el, { pointerEvents: 'auto' })
      .fromTo(panels, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.7, stagger: 0.07 })
      .fromTo(text, { yPercent: 110, autoAlpha: 1 }, { yPercent: 0, duration: 0.6, ease: 'expo.out' }, '-=0.25')
      .add(() => {
        window.__introDelay = 0.7
        navigate(to)
        window.__lenis?.scrollTo(0, { immediate: true, force: true })
        window.scrollTo(0, 0)
      })
      .to(text, { yPercent: -110, duration: 0.45, ease: 'power3.in' }, '+=0.25')
      .set(text, { autoAlpha: 0 })
      .to(panels, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.7, stagger: 0.07 })
      .add(() => {
        busy.current = false
        gsap.set(el, { pointerEvents: 'none' })
        window.__lenis?.start()
        ScrollTrigger.refresh()
      })
  }, [navigate, pathname])

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div ref={overlay} className="fixed inset-0 z-[105] pointer-events-none flex">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="t-panel h-full flex-1 bg-ink scale-y-0" style={{ background: i % 2 ? '#16160f' : undefined }} />
        ))}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <span className="t-label block invisible font-display italic text-sand text-6xl md:text-8xl">{label}</span>
        </div>
      </div>
    </Ctx.Provider>
  )
}

export function TLink({ to, label, children, onClick, ...rest }) {
  const { go } = usePageTransition()
  return (
    <a href={to} onClick={(e) => { e.preventDefault(); onClick?.(); go(to, label) }} {...rest}>
      {children}
    </a>
  )
}
