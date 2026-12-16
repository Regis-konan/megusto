// src/pages/Menu.jsx
import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import menuImg from '../assets/images/menu.png'
import boxImg from '../assets/images/box.png'

export default function Menu() {
  const [open, setOpen] = useState(null) // 'menu' | 'box' | null
  const overlayRef = useRef(null)
  const modalRef = useRef(null)
  const imgRef = useRef(null)
  const card1Ref = useRef(null)
  const card2Ref = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    // Entrée des cartes empilées
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 }
    )
    gsap.fromTo(card1Ref.current,
      { opacity: 0, y: 60, rotate: -4 },
      { opacity: 1, y: 0, rotate: -4, duration: 0.9, ease: 'power3.out', delay: 0.35 }
    )
    gsap.fromTo(card2Ref.current,
      { opacity: 0, y: 80, rotate: 3 },
      { opacity: 1, y: 0, rotate: 3, duration: 0.9, ease: 'power3.out', delay: 0.5 }
    )
  }, [])

  const openCard = (type) => {
    setOpen(type)
    // Petite pause pour que le DOM monte
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!overlayRef.current || !modalRef.current || !imgRef.current) return

        gsap.fromTo(overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: 'power2.out' }
        )
        gsap.fromTo(modalRef.current,
          { opacity: 0, scale: 0.6, rotateY: -35, rotateX: 10, z: -300 },
          { opacity: 1, scale: 1, rotateY: 0, rotateX: 0, z: 0, duration: 0.7, ease: 'power3.out' }
        )
        gsap.fromTo(imgRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 0.9, ease: 'power2.out', delay: 0.1 }
        )
      })
    })
  }

  const closeCard = () => {
    if (!overlayRef.current || !modalRef.current) return
    gsap.to(modalRef.current, {
      opacity: 0, scale: 0.85, rotateY: 20, duration: 0.35, ease: 'power2.in',
      onComplete: () => setOpen(null)
    })
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' })
  }

  // Hover sur les cartes empilées
  const hoverCard = (ref, active) => {
    const current = ref === card1Ref ? -4 : 3
    gsap.to(ref.current, {
      y: active ? -12 : 0,
      rotate: active ? (current * 0.5) : current,
      scale: active ? 1.03 : 1,
      duration: 0.35,
      ease: 'power2.out'
    })
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20 md:pt-24 md:pb-24"
      style={{ backgroundColor: 'var(--bg-primary)', position: 'relative' }}
    >

      {/* Header */}
      <div ref={titleRef} className="text-center mb-12 md:mb-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] mb-4" style={{ color: 'var(--accent)' }}>
          — Me Gusto
        </p>
        <h1
          className="font-display italic font-bold leading-none mb-4"
          style={{ color: 'var(--text-primary)', fontSize: 'clamp(2.8rem, 8vw, 6rem)' }}
        >
          Notre <span style={{ color: 'var(--accent)' }}>Carte</span>
        </h1>
        <p className="font-body text-sm max-w-xs mx-auto" style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          Choisissez une carte pour la découvrir.
        </p>
      </div>

      {/* Cartes empilées */}
      <div style={{ position: 'relative', width: 300, height: 420, perspective: 1000 }}>

        {/* Carte du bas — Box */}
        <div
          ref={card2Ref}
          onClick={() => openCard('box')}
          onMouseEnter={() => hoverCard(card2Ref, true)}
          onMouseLeave={() => hoverCard(card2Ref, false)}
          style={{
            position: 'absolute',
            top: 24,
            left: 18,
            width: 280,
            height: 380,
            borderRadius: 20,
            overflow: 'hidden',
            cursor: 'pointer',
            boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
            transformOrigin: 'center bottom',
            willChange: 'transform',
          }}
        >
          <img
            src={boxImg}
            alt="Compose ta box"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)'
          }} />
          <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>Composer</p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700, fontSize: '1.4rem', color: '#fff' }}>Ta Box</p>
          </div>
        </div>

        {/* Carte du dessus — Menu */}
        <div
          ref={card1Ref}
          onClick={() => openCard('menu')}
          onMouseEnter={() => hoverCard(card1Ref, true)}
          onMouseLeave={() => hoverCard(card1Ref, false)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 280,
            height: 380,
            borderRadius: 20,
            overflow: 'hidden',
            cursor: 'pointer',
            boxShadow: '0 28px 70px rgba(0,0,0,0.22)',
            transformOrigin: 'center bottom',
            willChange: 'transform',
          }}
        >
          <img
            src={menuImg}
            alt="Menu"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)'
          }} />
          <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>Découvrir</p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700, fontSize: '1.4rem', color: '#fff' }}>Le Menu</p>
          </div>

          {/* Badge tap */}
          <div style={{
            position: 'absolute', top: 16, right: 16,
            background: 'var(--accent)', borderRadius: '999px',
            padding: '5px 12px',
            fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#fff',
          }}>
            Appuyez
          </div>
        </div>

      </div>

      <p className="font-mono text-[10px] uppercase tracking-[0.25em] mt-10" style={{ color: 'var(--text-secondary)' }}>
        Cliquez sur une carte
      </p>

      {/* ── MODAL 3D ── */}
      {open && (
        <div
          ref={overlayRef}
          onClick={closeCard}
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(10,7,5,0.82)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px',
            perspective: 1200,
          }}
        >
          <div
            ref={modalRef}
            onClick={e => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: 480,
              width: '100%',
              maxHeight: '90vh',
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            <img
              ref={imgRef}
              src={open === 'menu' ? menuImg : boxImg}
              alt={open === 'menu' ? 'Menu Me Gusto' : 'Compose ta box'}
              style={{ width: '100%', maxHeight: '90vh', objectFit: 'contain', display: 'block', borderRadius: 24 }}
            />

            {/* Bouton fermer */}
            <button
              onClick={closeCard}
              style={{
                position: 'absolute', top: 16, right: 16,
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(10,7,5,0.7)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-body)', fontSize: 18, lineHeight: 1,
                backdropFilter: 'blur(8px)',
              }}
              aria-label="Fermer"
            >
              ×
            </button>

            {/* Shine effect */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 24, pointerEvents: 'none',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)',
            }} />
          </div>
        </div>
      )}

    </div>
  )
}