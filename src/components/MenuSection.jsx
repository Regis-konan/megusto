// src/components/MenuSection.jsx
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import menuData from '../data/menu.json'

import baconChicken from '../assets/images/bacon_chicken.png'
import crispyChicken from '../assets/images/crispy_chicken.png'
import deluxTagliatelle from '../assets/images/delux_tagliatelle.png'
import gambaSaussice from '../assets/images/gamba_and_saussice.png'
import gbonhiTagliatelle from '../assets/images/gbonhi_tagliatelle.png'

gsap.registerPlugin(ScrollTrigger)

const localImages = [
  baconChicken,
  crispyChicken,
  deluxTagliatelle,
  gambaSaussice,
  gbonhiTagliatelle,
]

const featuredPlats = menuData.plats.slice(0, 5).map((item, i) => ({
  ...item,
  image: localImages[i] || item.image,
}))

const ITEMS_PER_PAGE = 3
const TOTAL_PAGES = featuredPlats.length

export default function MenuSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const taglineRef = useRef(null)
  const cardsRef = useRef([])
  const ctaRef = useRef(null)
  const [page, setPage] = useState(0)
  const intervalRef = useRef(null)

  const visiblePlats = []
  for (let i = 0; i < ITEMS_PER_PAGE; i++) {
    const index = (page + i) % featuredPlats.length
    visiblePlats.push(featuredPlats[index])
  }

  const nextPage = () => setPage((prev) => (prev + 1) % TOTAL_PAGES)
  const prevPage = () => setPage((prev) => (prev - 1 + TOTAL_PAGES) % TOTAL_PAGES)

  // Défilement automatique
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setPage((prev) => (prev + 1) % TOTAL_PAGES)
    }, 4000)

    return () => clearInterval(intervalRef.current)
  }, [])

  // Reset l'intervalle quand l'utilisateur clique manuellement
  const resetInterval = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setPage((prev) => (prev + 1) % TOTAL_PAGES)
    }, 4000)
  }

  const handlePrev = () => {
    prevPage()
    resetInterval()
  }

  const handleNext = () => {
    nextPage()
    resetInterval()
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      )

      gsap.fromTo(taglineRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.2,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      )

      gsap.fromTo(ctaRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (cardsRef.current.length === 0) return
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }
    )
  }, [page])

  return (
    <section
      ref={sectionRef}
      className="pt-12 pb-12 md:pt-16 md:pb-12 px-6"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-6">
          <div>
            <p
              ref={taglineRef}
              className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              — Nos spécialités
            </p>
            <h2
              ref={headingRef}
              className="font-display italic font-bold leading-none"
              style={{
                color: 'var(--text-primary)',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              }}
            >
              La carte qui<br />
              <span style={{ color: 'var(--accent)' }}>donne faim</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              aria-label="Précédent"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              aria-label="Suivant"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mb-8">
          {visiblePlats.map((item, i) => (
            <div
              key={`${item.id}-${i}`}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group relative overflow-hidden cursor-pointer"
              style={{
                borderTop: '1px solid var(--border-color)',
                borderLeft: i > 0 ? '1px solid var(--border-color)' : 'none',
              }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.nom}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(to top, rgba(10,7,5,0.85) 0%, transparent 60%)' }}
                />
              </div>

              <div className="p-6 pb-8">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display italic text-xl leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {item.nom}
                  </h3>
                  <span className="font-mono text-sm ml-4 shrink-0 mt-1" style={{ color: 'var(--accent)' }}>
                    {item.prix.toLocaleString()} F
                  </span>
                </div>

                <p className="font-body text-sm mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>

                <div
                  className="h-px mb-4 transition-all duration-500 origin-left"
                  style={{ backgroundColor: 'var(--accent)', opacity: 0.3, transform: 'scaleX(0.3)' }}
                  ref={(el) => {
                    if (!el) return
                    el.closest('.group')?.addEventListener('mouseenter', () => {
                      el.style.transform = 'scaleX(1)'
                      el.style.opacity = '0.7'
                    })
                    el.closest('.group')?.addEventListener('mouseleave', () => {
                      el.style.transform = 'scaleX(0.3)'
                      el.style.opacity = '0.3'
                    })
                  }}
                />

                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 font-body text-xs tracking-wide uppercase transition-all duration-300 group-hover:gap-3"
                  style={{ color: 'var(--accent)' }}
                >
                  Commander
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div ref={ctaRef} className="flex justify-center">
          <Link
            to="/menu"
            className="group flex items-center gap-3 px-10 py-4 rounded-full font-body text-sm font-medium transition-all duration-300"
            style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'var(--accent)'
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = '#fff'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.borderColor = 'var(--border-color)'
              e.currentTarget.style.color = 'var(--text-primary)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Voir toute la carte
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  )
}