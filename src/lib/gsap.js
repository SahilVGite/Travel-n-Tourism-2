import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP)

// Delay (s) before a freshly mounted page plays its intro: long while the
// loader runs, short after a page transition.
window.__introDelay = 3.1
export const introDelay = () => window.__introDelay ?? 0

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP }
