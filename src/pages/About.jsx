// src/pages/About.jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import menuData from '../data/menu.json'
import about1 from '../assets/images/about1.png'
import about2 from '../assets/images/about2.png'

gsap.registerPlugin(ScrollTrigger)

const values = [
  {
    icon: '✦',
    num: '01',
    title: 'Fraîcheur',
    description: 'Préparée à la commande, jamais réchauffée. La box que vous recevez sort directement de la cuisine.',
  },
  {
    icon: '◈',
    num: '02',
    title: 'Générosité',
    description: 'On ne compte pas le fromage. Ni les garnitures. Une box Me Gusto, ça se voit — et ça se sent.',
  },
  {
    icon: '◎',
    num: '03',
    title: 'Accessibilité',
    description: "Street food de qualité à Abidjan, sans se ruiner. C'est le pari qu'on a fait dès le premier jour.",
  },
]

export default function About() {
  const wrapRef      = useRef(null)
  const line1Ref     = useRef(null)
  const line2Ref     = useRef(null)
  const subtitleRef  = useRef(null)
  const img1Ref      = useRef(null)
  const img2Ref      = useRef(null)
  const badgeRef     = useRef(null)
  const textBlockRef = useRef(null)
  const valTitleRef  = useRef(null)
  const valuesRef    = useRef([])
  const ctaRef       = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    // ── HERO : clip reveal + fade subtitle
    const heroTl = gsap.timeline({ delay: 0.1 })
    heroTl
      .fromTo(wrapRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      .fromTo(line1Ref.current,
        { yPercent: 105 },
        { yPercent: 0, duration: 1, ease: 'power4.out' }, 0.2)
      .fromTo(line2Ref.current,
        { yPercent: 105 },
        { yPercent: 0, duration: 1, ease: 'power4.out' }, 0.38)
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 0.7)

    const ctx = gsap.context(() => {

      // ── SECTION SPLIT : texte glisse + images 3D perspective
      gsap.fromTo(textBlockRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: textBlockRef.current, start: 'top 78%', toggleActions: 'play none none none' }
        }
      )
      gsap.fromTo(img1Ref.current,
        { opacity: 0, rotateY: 18, rotateX: -8, y: 40, transformPerspective: 900 },
        {
          opacity: 1, rotateY: 0, rotateX: 0, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: img1Ref.current, start: 'top 80%', toggleActions: 'play none none none' }
        }
      )
      gsap.fromTo(img2Ref.current,
        { opacity: 0, rotateY: -14, rotateX: 10, y: 60, transformPerspective: 900 },
        {
          opacity: 1, rotateY: 0, rotateX: 0, y: 0, duration: 1.3, ease: 'power3.out', delay: 0.18,
          scrollTrigger: { trigger: img1Ref.current, start: 'top 80%', toggleActions: 'play none none none' }
        }
      )
      gsap.fromTo(badgeRef.current,
        { opacity: 0, scale: 0.5, rotate: -12 },
        {
          opacity: 1, scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(1.7)', delay: 0.5,
          scrollTrigger: { trigger: img1Ref.current, start: 'top 80%', toggleActions: 'play none none none' }
        }
      )

      // ── VALEURS : titre + lignes en cascade
      gsap.fromTo(valTitleRef.current,
        { opacity: 0, y: 40, skewY: 2 },
        {
          opacity: 1, y: 0, skewY: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: valTitleRef.current, start: 'top 82%', toggleActions: 'play none none none' }
        }
      )
      valuesRef.current.forEach((el, i) => {
        if (!el) return
        // Ligne du bas anime sa largeur
        const line = el.querySelector('.val-line')
        gsap.fromTo(el,
          { opacity: 0, x: -40, rotateX: 8, transformPerspective: 600 },
          {
            opacity: 1, x: 0, rotateX: 0, duration: 0.85, ease: 'power3.out', delay: i * 0.14,
            scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none none' }
          }
        )
        if (line) {
          gsap.fromTo(line,
            { scaleX: 0, transformOrigin: 'left' },
            {
              scaleX: 1, duration: 0.7, ease: 'power2.out', delay: i * 0.14 + 0.3,
              scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none none' }
            }
          )
        }
      })

      // ── CTA : slide depuis le bas + léger flip Y
      gsap.fromTo(ctaRef.current,
        { opacity: 0, y: 60, rotateX: 6, transformPerspective: 800 },
        {
          opacity: 1, y: 0, rotateX: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 90%', toggleActions: 'play none none none' }
        }
      )

      // ── Parallaxe douce sur les images au scroll
      gsap.to(img1Ref.current, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: img1Ref.current, start: 'top bottom', end: 'bottom top', scrub: true }
      })
      gsap.to(img2Ref.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: img2Ref.current, start: 'top bottom', end: 'bottom top', scrub: true }
      })
    })

    return () => {
      heroTl.kill()
      ctx.revert()
    }
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>

      {/* ══ 1. HEADER compact 2 colonnes ══ */}
      <div
        ref={wrapRef}
        className="px-6"
        style={{
          paddingTop: 'calc(var(--navbar-height) + 48px)',
          paddingBottom: 52,
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-end">

          {/* Titre clip-reveal */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] mb-5" style={{ color: 'var(--accent)' }}>
              — Notre histoire
            </p>
            <div style={{ overflow: 'hidden' }}>
              <h1 ref={line1Ref} className="font-display italic font-bold"
                style={{ color: 'var(--text-primary)', fontSize: 'clamp(2.2rem, 6vw, 3rem)', lineHeight: 1.05, display: 'block' }}>
                Une obsession.
              </h1>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <h1 ref={line2Ref} className="font-display italic font-bold"
                style={{ color: 'var(--accent)', fontSize: 'clamp(2.2rem, 6vw, 3rem)', lineHeight: 1.1, display: 'block' }}>
                La pasta box.
              </h1>
            </div>
          </div>

          {/* Sous-titre droite */}
          <p ref={subtitleRef} className="font-body text-base"
            style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
            Me Gusto est né d'une idée simple : à Abidjan, on mérite une pasta box qui envoie.
            Crémeuse, généreuse, du vrai fromage fondu — pas un truc réchauffé.
          </p>
        </div>
      </div>

      {/* ══ 2. SECTION SPLIT — texte + images 3D ══ */}
      <div className="px-6 py-16 md:py-24" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Texte */}
          <div ref={textBlockRef}>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] mb-8" style={{ color: 'var(--accent)' }}>
              — Qui sommes-nous
            </p>
            <div className="space-y-6">
              <p className="font-body text-lg" style={{ color: 'var(--text-primary)', lineHeight: 2, fontWeight: 500 }}>
                Me Gusto est né d'une idée simple : à Abidjan, on mérite une pasta box qui envoie.
              </p>
              <p className="font-body text-base" style={{ color: 'var(--text-secondary)', lineHeight: 2 }}>
                Crémeuse, généreuse, avec du vrai fromage fondu par-dessus — pas un truc réchauffé.
                On a commencé petit. Une recette, une barquette, un bouche-à-oreille.
              </p>
              <p className="font-body text-base" style={{ color: 'var(--text-secondary)', lineHeight: 2 }}>
                Aujourd'hui 3 adresses dans la ville — et la même exigence depuis le premier jour.
                Chaque box est faite à la commande. Vous choisissez, on prépare.
              </p>
            </div>
          </div>

          {/* Images 3D */}
          <div className="relative h-[400px] md:h-[480px]" style={{ perspective: 1000 }}>
            <div
              ref={img1Ref}
              className="absolute top-0 right-0 w-[78%] h-[240px] md:h-[300px]"
              style={{
                borderRadius: 20, overflow: 'hidden',
                boxShadow: '0 32px 80px rgba(0,0,0,0.15)',
                willChange: 'transform',
              }}
            >
              <img src={about1} alt="Me Gusto" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(200,101,27,0.08) 0%, transparent 60%)' }} />
            </div>

            <div
              ref={img2Ref}
              className="absolute bottom-0 left-0 w-[62%] h-[180px] md:h-[230px]"
              style={{
                borderRadius: 20, overflow: 'hidden',
                boxShadow: '0 24px 60px rgba(0,0,0,0.18)',
                border: '4px solid var(--bg-primary)',
                willChange: 'transform',
              }}
            >
              <img src={about2} alt="Préparation" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            {/* Badge animé */}
            <div
              ref={badgeRef}
              className="absolute right-3 md:right-4 bottom-[120px] md:bottom-[155px]"
              style={{
                background: 'var(--accent)',
                borderRadius: 16, padding: '12px 18px',
                boxShadow: '0 12px 30px rgba(200,101,27,0.45)',
                zIndex: 10, willChange: 'transform',
              }}
            >
              <p className="font-mono" style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 2 }}>Fait à la</p>
              <p className="font-display italic font-bold" style={{ color: '#fff', fontSize: '1.1rem' }}>commande</p>
            </div>
          </div>
        </div>
      </div>

      {/* ══ 3. VALEURS — lignes animées ══ */}
      <div className="py-14 md:py-20" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="max-w-6xl mx-auto px-6">

          <div ref={valTitleRef} className="flex items-end justify-between mb-8 md:mb-14">
            <h2 className="font-display italic font-bold"
              style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
              Ce qui nous<br /><span style={{ color: 'var(--accent)' }}>définit</span>
            </h2>
            <p className="font-body text-sm hidden md:block" style={{ color: 'var(--text-secondary)', maxWidth: 200, textAlign: 'right', lineHeight: 1.8 }}>
              Trois principes.<br />Depuis le premier jour.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {values.map((v, i) => (
              <div
                key={v.title}
                ref={el => (valuesRef.current[i] = el)}
                className="grid grid-cols-[40px_1fr] md:grid-cols-[56px_170px_1fr] gap-x-4 md:gap-x-8 gap-y-2 items-center"
                style={{
                  padding: '30px 0',
                  position: 'relative',
                  cursor: 'default',
                  willChange: 'transform',
                }}
                onMouseEnter={e => {
                  gsap.to(e.currentTarget, { x: 10, duration: 0.3, ease: 'power2.out' })
                  gsap.to(e.currentTarget.querySelector('.val-icon'), { rotate: 20, scale: 1.2, duration: 0.3 })
                }}
                onMouseLeave={e => {
                  gsap.to(e.currentTarget, { x: 0, duration: 0.4, ease: 'power2.out' })
                  gsap.to(e.currentTarget.querySelector('.val-icon'), { rotate: 0, scale: 1, duration: 0.3 })
                }}
              >
                {/* Ligne séparatrice animée */}
                <div className="val-line" style={{
                  position: 'absolute', top: 0, left: 0, right: 0,
                  height: 1, background: 'var(--border-color)',
                }} />

                <span className="font-mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent)', opacity: 0.6 }}>
                  {v.num}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="val-icon" style={{ fontSize: 16, color: 'var(--accent)', display: 'inline-block' }}>{v.icon}</span>
                  <h3 className="font-display italic" style={{ fontSize: '1.4rem', color: 'var(--text-primary)', lineHeight: 1 }}>
                    {v.title}
                  </h3>
                </div>

                <p className="font-body text-sm col-span-2 md:col-span-1" style={{ color: 'var(--text-secondary)', lineHeight: 1.85 }}>
                  {v.description}
                </p>
              </div>
            ))}
            {/* Dernière ligne */}
            <div style={{ height: 1, background: 'var(--border-color)' }} />
          </div>
        </div>
      </div>

      {/* ══ 4. CTA split ══ */}
      <div ref={ctaRef} style={{ willChange: 'transform' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2" style={{ minHeight: 280 }}>

          <div
            className="px-6 py-10 md:px-12 md:py-14"
            style={{
              background: 'var(--accent)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 32,
            }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color: 'rgba(255,255,255,0.5)' }}>
              — Prêt à goûter ?
            </p>
            <h2 className="font-display italic font-bold"
              style={{ color: '#fff', fontSize: 'clamp(1.8rem, 5vw, 3rem)', lineHeight: 1.1 }}>
              3 adresses.<br />Une seule<br />obsession.
            </h2>
          </div>

          <div
            className="px-6 py-10 md:px-12 md:py-14 border-t md:border-t-0 md:border-l"
            style={{
              borderColor: 'var(--border-color)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24,
            }}
          >
            <p className="font-body text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.9, maxWidth: 280 }}>
              Commandez sur WhatsApp ou venez directement dans l'une de nos adresses à Abidjan.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 240, width: '100%' }}>
              <a
                href={`https://wa.me/${menuData.restaurant.whatsapp}`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'block', textAlign: 'center', padding: '14px 28px',
                  background: 'var(--accent)', color: '#fff', borderRadius: 999,
                  fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Commander →
              </a>
              <Link to="/contact"
                style={{
                  display: 'block', textAlign: 'center', padding: '13px 28px',
                  border: '1px solid var(--border-color)', color: 'var(--text-primary)',
                  borderRadius: 999, fontFamily: 'var(--font-body)', fontSize: 14,
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-primary)' }}
              >
                Nous trouver
              </Link>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}