// src/pages/Contact.jsx
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import menuData from '../data/menu.json'

// Défini EN DEHORS de Contact pour que l'input ne perde pas le focus à chaque lettre
function Field({ id, label, type = 'text', ph = '', form, setForm, errors, setErrors }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label
        htmlFor={id}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--text-secondary)',
        }}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={form[id]}
        placeholder={ph}
        onChange={e => {
          setForm(p => ({ ...p, [id]: e.target.value }))
          setErrors(p => ({ ...p, [id]: false }))
        }}
        style={{
          background: 'var(--bg-secondary, rgba(28,26,23,0.04))',
          border: `1px solid ${errors[id] ? 'var(--accent)' : 'var(--border-color)'}`,
          borderRadius: 2,
          padding: '13px 16px',
          fontFamily: 'var(--font-body)',
          fontSize: 16, // 16px minimum : évite le zoom automatique sur iPhone
          color: 'var(--text-primary)',
          outline: 'none',
          transition: 'border-color 0.25s',
          width: '100%',
        }}
        onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
        onBlur={e => (e.currentTarget.style.borderColor = errors[id] ? 'var(--accent)' : 'var(--border-color)')}
      />
    </div>
  )
}

export default function Contact() {
  const heroRef = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.1 }
    )
  }, [])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = true
    if (!form.message.trim()) e.message = true
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    const text = `Bonjour, je m'appelle ${form.name.trim()}.${form.phone ? ' Tél : ' + form.phone + '.' : ''} ${form.message.trim()}`
    window.open(
      `https://wa.me/${menuData.restaurant.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank'
    )
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', phone: '', message: '' })
    }, 4000)
  }

  const fieldProps = { form, setForm, errors, setErrors }

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <div
        className="px-6 pt-[120px] pb-14 md:pt-[140px] md:pb-[72px]"
        style={{
          background: 'var(--bg-primary)',
          borderBottom: '1px solid var(--border-color)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span aria-hidden="true" className="hidden md:block" style={{ position: 'absolute', left: 40, top: 60, fontFamily: 'var(--font-mono)', fontSize: 28, color: 'var(--accent)', opacity: 0.15, letterSpacing: -4 }}>{'›'.repeat(6)}</span>
        <span aria-hidden="true" className="hidden md:block" style={{ position: 'absolute', right: 40, bottom: 40, fontFamily: 'var(--font-mono)', fontSize: 28, color: 'var(--accent)', opacity: 0.15, letterSpacing: -4 }}>{'›'.repeat(6)}</span>

        <div ref={heroRef}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 20 }}>
            Me Gusto
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontStyle: 'italic',
              fontSize: 'clamp(2.6rem, 7vw, 6rem)',
              lineHeight: 1,
              color: 'var(--text-primary)',
              marginBottom: 24,
            }}
          >
            Contactez-<span style={{ color: 'var(--accent)' }}>nous</span>
          </h1>
          <svg width="120" height="12" viewBox="0 0 120 12" fill="none" style={{ display: 'block', margin: '0 auto 20px' }}>
            <path d="M0 6 Q15 0 30 6 Q45 12 60 6 Q75 0 90 6 Q105 12 120 6" stroke="var(--accent)" strokeWidth="1.5" fill="none" opacity="0.5" />
          </svg>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--text-secondary)', maxWidth: 420, margin: '0 auto', lineHeight: 1.7 }}>
            Une commande, une réservation, une question. On vous répond personnellement.
          </p>
        </div>
      </div>

      {/* ── FORMULAIRE + CARTE INFOS ── */}
      <div className="max-w-[1080px] mx-auto px-6 pt-12 md:pt-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-7 items-start">

          {/* Formulaire */}
          <div
            className="p-6 md:p-10"
            style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: 4,
            }}
          >
            <form onSubmit={handleSubmit} noValidate>
              <div style={{ marginBottom: 16 }}>
                <Field id="phone" label="Téléphone" type="tel" ph="+225 07 00 00 00" {...fieldProps} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <Field id="name" label="Prénom *" ph="Aya" {...fieldProps} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label
                  htmlFor="message"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  placeholder="Je voudrais commander..."
                  onChange={e => { setForm(p => ({ ...p, message: e.target.value })); setErrors(p => ({ ...p, message: false })) }}
                  style={{
                    background: 'var(--bg-secondary, rgba(28,26,23,0.04))',
                    border: `1px solid ${errors.message ? 'var(--accent)' : 'var(--border-color)'}`,
                    borderRadius: 2,
                    padding: '13px 16px',
                    fontFamily: 'var(--font-body)',
                    fontSize: 16,
                    color: 'var(--text-primary)',
                    outline: 'none',
                    resize: 'none',
                    transition: 'border-color 0.25s',
                    width: '100%',
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
                  onBlur={e => (e.currentTarget.style.borderColor = errors.message ? 'var(--accent)' : 'var(--border-color)')}
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto"
                style={{
                  marginTop: 24,
                  background: sent ? '#4A5D4E' : 'var(--accent)',
                  color: '#FDF5EC',
                  border: 'none',
                  borderRadius: 2,
                  padding: '14px 32px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  cursor: 'pointer',
                  transition: 'background 0.3s, opacity 0.2s',
                }}
                onMouseOver={e => { if (!sent) e.currentTarget.style.opacity = '0.85' }}
                onMouseOut={e => (e.currentTarget.style.opacity = '1')}
              >
                {sent ? '✓ Ouvert dans WhatsApp' : 'Envoyer via WhatsApp →'}
              </button>
            </form>
          </div>

          {/* Carte infos */}
          <div
            style={{
              background: 'linear-gradient(145deg, #3D5248 0%, #2A3B31 100%)',
              borderRadius: 4,
              padding: '36px 28px',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: '1.6rem',
                color: '#F5ECD7',
                marginBottom: 12,
              }}
            >
              Commande rapide
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(245,236,215,0.7)', lineHeight: 1.7, marginBottom: 28 }}>
              Envoyez directement votre commande sur WhatsApp. On prépare, vous récupérez.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a
                href={`https://wa.me/${menuData.restaurant.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  background: 'rgba(245,236,215,0.08)', borderRadius: 3, padding: '14px 16px',
                  textDecoration: 'none', transition: 'background 0.2s',
                }}
                onMouseOver={e => (e.currentTarget.style.background = 'rgba(245,236,215,0.15)')}
                onMouseOut={e => (e.currentTarget.style.background = 'rgba(245,236,215,0.08)')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8A87C" strokeWidth="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#F5ECD7' }}>WhatsApp</span>
              </a>

              <a
                href={menuData.restaurant.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  background: 'rgba(245,236,215,0.08)', borderRadius: 3, padding: '14px 16px',
                  textDecoration: 'none', transition: 'background 0.2s',
                }}
                onMouseOver={e => (e.currentTarget.style.background = 'rgba(245,236,215,0.15)')}
                onMouseOut={e => (e.currentTarget.style.background = 'rgba(245,236,215,0.08)')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8A87C" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#E8A87C" stroke="none"/></svg>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#F5ECD7' }}>Instagram</span>
              </a>

              <div style={{ borderTop: '1px solid rgba(245,236,215,0.12)', paddingTop: 20, marginTop: 8 }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#E8A87C', marginBottom: 8 }}>Horaires</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#F5ECD7' }}>Lundi – Samedi</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(245,236,215,0.6)', marginTop: 2 }}>11h – 22h</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3 CARTES CONTACT ── */}
      <div className="max-w-[1080px] mx-auto mt-10 px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div style={{ background: 'rgba(74,93,78,0.08)', border: '1px solid rgba(74,93,78,0.15)', borderRadius: 4, padding: '28px 24px' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(74,93,78,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A5D4E" strokeWidth="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 6 }}>Commande</p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 600, fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: 8 }}>WhatsApp</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Commandez directement, on vous répond en moins de 10 minutes.
            </p>
          </div>

          <div style={{ background: 'rgba(200,101,27,0.06)', border: '1px solid rgba(200,101,27,0.12)', borderRadius: 4, padding: '28px 24px' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(200,101,27,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="var(--accent)" stroke="none"/></svg>
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 6 }}>Réseaux</p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 600, fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: 8 }}>Instagram</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Suivez nos plats du jour et actualités en temps réel.
            </p>
          </div>

          <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 4, padding: '28px 24px' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(28,26,23,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 6 }}>Adresses</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {menuData.restaurant.adresses.map(addr => (
                <div key={addr.id}>
                  <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>{addr.ville}</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-secondary)' }}>{addr.adresse}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}