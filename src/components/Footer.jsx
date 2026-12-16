// src/components/Footer.jsx
import { Link } from 'react-router-dom'
import { WhatsAppInline } from './WhatsAppBtn'

export default function Footer() {
  return (
    <footer
      className="relative py-12 md:py-16 px-6 overflow-hidden"
      style={{ backgroundColor: 'var(--color-stone)' }}
    >
      {/* Formes abstraites */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-[0.04]"
        style={{ backgroundColor: 'var(--color-ember)' }}
      />
      <div
        className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full opacity-[0.03]"
        style={{ backgroundColor: 'var(--color-ember-soft)' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-full h-[1px] opacity-[0.04] rotate-12"
        style={{ backgroundColor: 'var(--color-cream-dark)' }}
      />

      <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <Link
            to="/"
            className="font-display italic font-bold text-2xl tracking-wide"
            style={{ color: 'var(--color-cream-dark)' }}
          >
            Me <span style={{ color: 'var(--accent)' }}>Gusto</span>
          </Link>
          <p
            className="font-body text-sm mt-2"
            style={{ color: 'rgba(245,236,215,0.5)' }}
          >
            Une expérience, pas un repas.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {['Carte', 'À propos', 'Contact'].map((label, i) => (
            <Link
              key={label}
              to={i === 0 ? '/menu' : i === 1 ? '/a-propos' : '/contact'}
              className="font-body text-sm transition-colors duration-300 hover:opacity-100"
              style={{ color: 'rgba(245,236,215,0.4)' }}
            >
              {label}
            </Link>
          ))}
        </div>

        <WhatsAppInline />
      </div>

      <div
        className="relative max-w-6xl mx-auto mt-10 pt-6 text-center border-t"
        style={{ borderColor: 'rgba(245,236,215,0.06)' }}
      >
        <p
          className="font-body text-xs"
          style={{ color: 'rgba(245,236,215,0.25)' }}
        >
          © {new Date().getFullYear()} Me Gusto. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}