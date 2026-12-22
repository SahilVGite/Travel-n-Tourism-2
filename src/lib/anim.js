import { gsap, SplitText, introDelay } from './gsap'

/**
 * Attribute-driven animations shared by every page. Call inside useGSAP
 * with the page root so everything is reverted when the page unmounts.
 *  data-chars   hero heading, characters rise in after the intro delay
 *  data-split   lines rise from a mask when scrolled into view
 *  data-fade    fade + lift on scroll
 *  data-reveal  image wrapper uncovered with clip-path, image de-zooms
 *  data-parallax="0.2"  vertical parallax at that speed
 *  data-fill    words light up as you scroll through the paragraph
 *  data-counter="120"  number counts up on view
 */
export function initCommon(root) {
  const q = (s) => root.querySelectorAll(s)
  const d = introDelay()

  q('[data-chars]').forEach((el) => {
    const s = SplitText.create(el, { type: 'chars,words', mask: 'chars', charsClass: 'char', wordsClass: 'word' })
    gsap.from(s.chars, { yPercent: 120, rotate: 10, duration: 1.2, ease: 'expo.out', stagger: 0.035, delay: d })
  })

  q('[data-split]').forEach((el) => {
    const hero = el.hasAttribute('data-hero')
    // autoSplit re-splits once web fonts load / on resize so line breaks stay correct.
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09,
        delay: hero ? d + 0.3 : 0,
        scrollTrigger: hero ? undefined : { trigger: el, start: 'top 88%' },
      }),
    })
  })

  q('[data-fade]').forEach((el) => {
    const hero = el.hasAttribute('data-hero')
    gsap.from(el, {
      y: 60, opacity: 0, duration: 1.1, ease: 'power3.out',
      delay: hero ? d + 0.5 : 0,
      scrollTrigger: hero ? undefined : { trigger: el, start: 'top 90%' },
    })
  })

  q('[data-reveal]').forEach((el) => {
    const img = el.querySelector('img')
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' })
    if (img) tl.from(img, { scale: 1.4, duration: 1.6, ease: 'expo.out' }, 0.2)
  })

  q('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || 0.2
    gsap.fromTo(el, { yPercent: speed * 50 }, {
      yPercent: -speed * 50, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  q('[data-fill]').forEach((el) => {
    SplitText.create(el, {
      type: 'words', wordsClass: 'word', autoSplit: true,
      onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.12 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      }),
    })
  })

  q('[data-counter]').forEach((el) => {
    const obj = { v: 0 }
    const end = parseFloat(el.dataset.counter)
    gsap.to(obj, {
      v: end, duration: 2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString() },
    })
  })
}
