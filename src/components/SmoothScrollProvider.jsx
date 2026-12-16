// src/components/SmoothScrollProvider.jsx
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 2),
      smoothWheel: true,
      smoothTouch: false,
      normalizeWheel: true,
    })

    lenisRef.current = lenis

    // Sync Lenis → ScrollTrigger
    lenis.on('scroll', () => ScrollTrigger.update())

    // Fonction nommée pour pouvoir la retirer proprement
    function rafLoop(time) {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafLoop)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafLoop)
      lenis.destroy()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return children
}