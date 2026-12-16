// src/components/Hero.jsx
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ArrowRight } from 'lucide-react'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=1800&q=90'

export default function Hero() {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const vignetteRef = useRef(null)
  const taglineRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollHintRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 })

    tl.fromTo(imageRef.current,
      { scale: 1.15, filter: 'brightness(0.5) blur(4px)' },
      { scale: 1.05, filter: 'brightness(0.85) blur(0px)', duration: 1.8, ease: 'power2.out' }
    )

    tl.fromTo(vignetteRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: 'power2.out' },
      '<'
    )

    tl.fromTo(taglineRef.current,
      { opacity: 0, y: 8, letterSpacing: '0.5em' },
      { opacity: 1, y: 0, letterSpacing: '0.3em', duration: 0.8, ease: 'power3.out' },
      '-=0.8'
    )

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 30, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
      '-=0.4'
    )

    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
      '-=0.3'
    )

    tl.fromTo(ctaRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.2'
    )

    tl.fromTo(scrollHintRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.1'
    )

    return () => tl.kill()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden"
      style={{ backgroundColor: '#0A0705' }}
    >
      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <img
          src={HERO_IMAGE}
          alt="Pasta Box Me Gusto"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      <div ref={vignetteRef} className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,7,5,0.75) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, transparent 40%, rgba(10,7,5,0.6) 80%, rgba(10,7,5,0.95) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(10,7,5,0.25)' }}
        />
      </div>

      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px',
        }}
      />

      {/* Vague */}
      <div className="absolute bottom-0 left-0 right-0 z-10" style={{ marginBottom: '-1px' }}>
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 50 C240 100, 480 0, 720 40 C960 80, 1200 10, 1440 45 L1440 100 L0 100 Z"
            fill="var(--bg-primary)"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        <p
          ref={taglineRef}
          className="font-mono text-[10px] uppercase tracking-[0.3em] mb-6"
          style={{ color: 'rgba(232,168,124,0.6)' }}
        >
          Abidjan · Côte d'Ivoire
        </p>

        <h1
          ref={titleRef}
          className="font-display italic font-bold leading-none mb-6"
          style={{
            color: 'var(--color-cream-dark)',
            fontSize: 'clamp(3.5rem, 12vw, 10rem)',
          }}
        >
          Me <span style={{ color: 'var(--accent)' }}>Gusto</span>
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-base md:text-lg mb-10 max-w-xs"
          style={{ color: 'rgba(245,236,215,0.55)', lineHeight: 1.7 }}
        >
          La Pasta Box qui change tout.
          <br />
          <span style={{ color: 'rgba(245,236,215,0.35)', fontSize: '0.8em' }}>
            Fraîche · Généreuse · Livrée
          </span>
        </p>

        <div ref={ctaRef} className="flex items-center gap-3 md:gap-4 flex-wrap justify-center">
          <Link
            to="/menu"
            className="group flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 rounded-full font-body font-medium text-sm transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
          >
            Voir la carte
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            to="/contact"
            className="px-6 py-3 md:px-8 md:py-4 rounded-full font-body text-sm transition-all duration-300"
            style={{
              border: '1px solid rgba(245,236,215,0.2)',
              color: 'rgba(245,236,215,0.7)',
              backdropFilter: 'blur(4px)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(245,236,215,0.5)'
              e.currentTarget.style.color = 'rgba(245,236,215,1)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(245,236,215,0.2)'
              e.currentTarget.style.color = 'rgba(245,236,215,0.7)'
            }}
          >
            Nous trouver
          </Link>
        </div>
      </div>

      {/* Indicateur de défilement : caché sur mobile */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span
          className="font-mono text-[9px] uppercase tracking-[0.3em]"
          style={{ color: 'rgba(245,236,215,0.25)' }}
        >
          Défiler
        </span>
        <div
          className="w-px h-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(245,236,215,0.25), transparent)',
            animation: 'scrollLine 2s ease-in-out infinite',
          }}
        />
        <style>{`
          @keyframes scrollLine {
            0%, 100% { opacity: 0.3; transform: scaleY(1); transform-origin: top; }
            50% { opacity: 1; transform: scaleY(0.5); transform-origin: top; }
          }
        `}</style>
      </div>
    </section>
  )
}