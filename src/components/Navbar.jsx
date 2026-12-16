// src/components/Navbar.jsx
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import BurgerMenu from './BurgerMenu'
import logo from '../assets/images/logo.png'

const navLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/menu', label: 'Carte' },
  { path: '/a-propos', label: 'À propos' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [burgerOpen, setBurgerOpen] = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({})
  const { dark, toggle } = useTheme()
  const location = useLocation()
  const navRef = useRef(null)
  const linkRefs = useRef({})

  const isHome = location.pathname === '/'
  // Sur la home non scrollée — on force blanc pour contraste avec le hero sombre
  const forceWhite = isHome && !scrolled

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const activeEl = linkRefs.current[location.pathname]
    if (!activeEl) return
    const { offsetLeft, offsetWidth } = activeEl
    setIndicatorStyle({ left: offsetLeft, width: offsetWidth })
  }, [location.pathname])

  const textColor = forceWhite ? 'rgba(255,255,255,0.9)' : 'var(--text-secondary)'
  const textActive = forceWhite ? '#fff' : 'var(--accent)'
  const logoBrightness = 'none'

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          padding: scrolled ? '12px 0' : '20px 0',
          backgroundColor: scrolled
            ? 'color-mix(in srgb, var(--bg-primary) 92%, transparent)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src={logo}
              alt="Me Gusto"
              className="transition-all duration-300 group-hover:opacity-80"
              style={{
                height: 50,
                width: 'auto',
                objectFit: 'contain',
                filter: logoBrightness,
              }}
            />
          </Link>

          {/* Liens desktop */}
          <div ref={navRef} className="hidden md:flex items-center gap-8 relative">
            <span
              className="absolute bottom-[-4px] h-[2px] rounded-full transition-all duration-300"
              style={{
                backgroundColor: forceWhite ? 'rgba(255,255,255,0.8)' : 'var(--accent)',
                ...indicatorStyle,
              }}
            />
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                ref={(el) => (linkRefs.current[link.path] = el)}
                className="font-body text-sm tracking-wide transition-colors duration-300 pb-1"
                style={{
                  color: location.pathname === link.path ? textActive : textColor,
                }}
                onMouseEnter={e => {
                  if (location.pathname !== link.path)
                    e.currentTarget.style.color = forceWhite ? '#fff' : 'var(--text-primary)'
                }}
                onMouseLeave={e => {
                  if (location.pathname !== link.path)
                    e.currentTarget.style.color = textColor
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions desktop */}
          <div className="hidden md:flex items-center gap-3">
            {/* Toggle thème */}
            <button
              onClick={toggle}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                border: `1px solid ${forceWhite ? 'rgba(255,255,255,0.3)' : 'var(--border-color)'}`,
                color: forceWhite ? '#fff' : 'var(--text-primary)',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = forceWhite ? 'rgba(255,255,255,0.7)' : 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = forceWhite ? 'rgba(255,255,255,0.3)' : 'var(--border-color)'}
              aria-label="Changer le thème"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* CTA */}
            <Link
              to="/menu"
              className="px-5 py-2 rounded-full text-sm font-body font-medium transition-all duration-300"
              style={{
                backgroundColor: forceWhite ? 'rgba(255,255,255,0.15)' : 'var(--accent)',
                color: '#fff',
                border: forceWhite ? '1px solid rgba(255,255,255,0.3)' : 'none',
                backdropFilter: forceWhite ? 'blur(4px)' : 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'var(--accent)'
                e.currentTarget.style.border = 'none'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = forceWhite ? 'rgba(255,255,255,0.15)' : 'var(--accent)'
                e.currentTarget.style.border = forceWhite ? '1px solid rgba(255,255,255,0.3)' : 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Commander
            </Link>
          </div>

          {/* Burger mobile */}
          <button
            onClick={() => setBurgerOpen(true)}
            className="md:hidden flex flex-col gap-[5px] p-2 group"
            aria-label="Menu"
          >
            <span className="block h-[2px] w-6 rounded-full transition-all duration-300"
              style={{ backgroundColor: forceWhite ? '#fff' : 'var(--text-primary)' }} />
            <span className="block h-[2px] w-4 rounded-full transition-all duration-300 group-hover:w-6"
              style={{ backgroundColor: 'var(--accent)' }} />
            <span className="block h-[2px] w-6 rounded-full transition-all duration-300"
              style={{ backgroundColor: forceWhite ? '#fff' : 'var(--text-primary)' }} />
          </button>
        </div>
      </nav>

      <BurgerMenu
        open={burgerOpen}
        onClose={() => setBurgerOpen(false)}
        links={navLinks}
      />
    </>
  )
}