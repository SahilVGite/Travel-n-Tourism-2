import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

function App() {
  const container = useRef(null)

  useGSAP(
    () => {
      gsap.from('.hero-title', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' })
    },
    { scope: container }
  )

  return (
    <main
      ref={container}
      className="min-h-screen flex items-center justify-center bg-slate-900 text-white"
    >
      <h1 className="hero-title text-5xl font-bold">Travel n Tourism</h1>
    </main>
  )
}

export default App
