// src/components/BurgerMenu.jsx
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, Sun, Moon } from 'lucide-react'
import { gsap } from 'gsap'
import { useTheme } from '../context/ThemeContext'

export default function BurgerMenu({ open, onClose, links }) {
  const overlayRef = useRef(null)
  const panelRef = useRef(null)
  const linksRef = useRef([])
  const bottomRef = useRef(null)
  const { dark, toggle } = useTheme()
  const location = useLocation()

  useEffect(() => {
    if (!open) return

    document.body.style.overflow = 'hidden'

    const tl = gsap.timeline()

    // Overlay fade
    tl.fromTo(overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' }
    )
    // Panel slide depuis la droite
    .fromTo(panelRef.current,
      { x: '100%' },
      { x: '0%', duration: 0.45, ease: 'power3.out' },
      '<'
    )
    // Liens en stagger
    .fromTo(linksRef.current,
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.4,
        stagger: 0.07,
        ease: 'power3.out',
      },
      '-=0.2'
    )
    // Footer du menu
    .fromTo(bottomRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
      '-=0.1'
    )

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleClose = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = ''
        onClose()
      }
    })
    tl.to(panelRef.current, {
      x: '100%',
      duration: 0.35,
      ease: 'power3.in',
    })
    .to(overlayRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
    }, '-=0.15')
  }

  // Fermer avec Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape' && open) handleClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open])

  if (!open) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100]"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={handleClose}
    >
      {/* Panel */}
      <div
        ref={panelRef}
        className="absolute top-0 right-0 h-full w-full max-w-sm flex flex-col"
        style={{ backgroundColor: 'var(--bg-primary)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header du panel */}
        <div
          className="flex items-center justify-between px-8 py-6 border-b"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <span
            className="font-display italic font-bold text-xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Me <span style={{ color: 'var(--accent)' }}>Gusto</span>
          </span>
          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
            style={{
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
            }}
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Liens */}
        <nav className="flex flex-col px-8 pt-10 gap-2 flex-1">
          {links.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              ref={(el) => (linksRef.current[i] = el)}
              onClick={handleClose}
              className="group flex items-center justify-between py-4 border-b transition-all duration-300"
              style={{
                borderColor: 'var(--border-color)',
                color: location.pathname === link.path
                  ? 'var(--accent)'
                  : 'var(--text-primary)',
              }}
            >
              <span className="font-display text-3xl italic tracking-wide">
                {link.label}
              </span>
              {/* Numéro */}
              <span
                className="font-mono text-xs transition-colors duration-300"
                style={{ color: 'var(--text-secondary)' }}
              >
                0{i + 1}
              </span>
            </Link>
          ))}
        </nav>

        {/* Footer du menu */}
        <div
          ref={bottomRef}
          className="px-8 py-6 flex items-center justify-between border-t"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {/* Toggle thème */}
          <button
            onClick={toggle}
            className="flex items-center gap-2 text-sm font-body transition-colors duration-300"
            style={{ color: 'var(--text-secondary)' }}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
            {dark ? 'Mode clair' : 'Mode sombre'}
          </button>

          {/* CTA */}
          <Link
            to="/menu"
            onClick={handleClose}
            className="px-5 py-2 rounded-full text-sm font-body font-medium"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#fff',
            }}
          >
            Commander
          </Link>
        </div>
      </div>
    </div>
  )
}