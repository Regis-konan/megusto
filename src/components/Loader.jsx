// src/components/Loader.jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useTheme } from '../context/ThemeContext'
import loaderAnim from '../assets/Loader.svg'

export default function Loader({ onComplete }) {
  const { dark } = useTheme()
  const containerRef = useRef(null)
  const svgRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const barTrackRef = useRef(null)
  const barFillRef = useRef(null)
  const particlesRef = useRef([])

  // Couleurs selon le thème
  const bg = dark ? '#0A0705' : '#FDF5EC'
  const textColor = dark ? '#F5ECD7' : '#1C1A17'
  const accent = '#C8651B'
  const subColor = dark ? 'rgba(245,236,215,0.4)' : 'rgba(28,26,23,0.4)'
  const haloColor = dark ? 'rgba(200,101,27,0.12)' : 'rgba(200,101,27,0.08)'
  const barTrackColor = dark ? 'rgba(200,101,27,0.15)' : 'rgba(200,101,27,0.12)'
  const particleColor = '#C8651B'

  useEffect(() => {
    const tl = gsap.timeline()

    tl.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: 'power2.out' }
    )
    .fromTo(svgRef.current,
      { opacity: 0, scale: 0.88, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      '-=0.1'
    )
    .fromTo(titleRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(barTrackRef.current,
      { opacity: 0, scaleX: 0.6 },
      { opacity: 1, scaleX: 1, duration: 0.4, ease: 'power2.out' },
      '-=0.2'
    )
    .fromTo(barFillRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 2.2, ease: 'power1.inOut', transformOrigin: 'left center' },
      '-=0.1'
    )
    .to([titleRef.current, subtitleRef.current, barTrackRef.current],
      { opacity: 0, y: -8, duration: 0.4, ease: 'power2.in', stagger: 0.05 },
      '+=0.1'
    )
    .to(svgRef.current,
      { opacity: 0, scale: 1.08, duration: 0.5, ease: 'power2.in' },
      '-=0.2'
    )
    .to(containerRef.current,
      {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.in',
        onComplete: () => { if (onComplete) onComplete() }
      },
      '-=0.2'
    )

    particlesRef.current.forEach((el) => {
      if (!el) return
      gsap.fromTo(el,
        { opacity: 0, y: 0, scale: 1 },
        {
          opacity: gsap.utils.random(0.3, 0.7),
          y: gsap.utils.random(-50, -100),
          x: gsap.utils.random(-20, 20),
          scale: gsap.utils.random(0.2, 0.6),
          duration: gsap.utils.random(1.5, 3),
          delay: gsap.utils.random(0.2, 1.5),
          repeat: -1,
          repeatDelay: gsap.utils.random(0.5, 1.5),
          ease: 'power1.out',
          onRepeat: () => {
            gsap.set(el, { opacity: 0, y: 0, x: 0, scale: 1 })
          }
        }
      )
    })

    return () => { tl.kill() }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{ backgroundColor: bg, zIndex: 9999 }}
    >
      {/* Halo ambiant */}
      <div
        style={{
          position: 'absolute',
          width: '360px',
          height: '260px',
          background: `radial-gradient(ellipse, ${haloColor} 0%, transparent 70%)`,
          bottom: '38%',
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none'
        }}
      />

      {/* Particles braises */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            ref={el => particlesRef.current[i] = el}
            style={{
              position: 'absolute',
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              borderRadius: '50%',
              backgroundColor: particleColor,
              left: `${38 + Math.random() * 24}%`,
              bottom: '42%',
            }}
          />
        ))}
      </div>

      {/* SVG animé */}
      <div ref={svgRef} style={{ position: 'relative', width: '220px', height: '220px' }}>
        <img
          src={loaderAnim}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Textes */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', marginTop: '20px' }}>
        <p
          ref={titleRef}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontWeight: 700,
            fontSize: '40px',
            color: textColor,
            letterSpacing: '0.04em',
            lineHeight: 1,
            margin: 0
          }}
        >
          Me <span style={{ color: accent }}>Gusto</span>
        </p>
        <p
          ref={subtitleRef}
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '10px',
            color: subColor,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            margin: 0
          }}
        >
          Une expérience, pas un repas
        </p>
      </div>

      {/* Barre de chargement */}
      <div
        ref={barTrackRef}
        style={{
          marginTop: '28px',
          width: '160px',
          height: '1px',
          backgroundColor: barTrackColor,
          borderRadius: '1px',
          overflow: 'hidden'
        }}
      >
        <div
          ref={barFillRef}
          style={{
            height: '100%',
            backgroundColor: accent,
            transformOrigin: 'left center',
            transform: 'scaleX(0)',
            borderRadius: '1px'
          }}
        />
      </div>
    </div>
  )
}