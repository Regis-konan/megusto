// src/components/Addresses.jsx
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import menuData from '../data/menu.json'

gsap.registerPlugin(ScrollTrigger)

const addresses = menuData.restaurant.adresses

const LOCATIONS = [
  { label: 'Aghien', maps: 'https://maps.google.com/?q=Aghien,Abidjan', embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972!2d-3.9!3d5.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAghien%2C+Abidjan!5e0!3m2!1sfr!2sci!4v1' },
  { label: 'Djorogobité', maps: 'https://maps.google.com/?q=Me+Gusto+Djorogobité+Abidjan', embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.5!2d-3.9876!3d5.3876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMe+Gusto+Djorogob%C3%Aet%C3%A9!5e0!3m2!1sfr!2sci!4v1' },
  { label: 'Yopougon', maps: 'https://maps.google.com/?q=Me+Gusto+Yopougon+Abidjan', embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.5!2d-4.0612!3d5.3489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sYopougon%2C+Abidjan!5e0!3m2!1sfr!2sci!4v1' },
]

export default function Addresses() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const taglineRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(taglineRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 82%', toggleActions: 'play none none none' }
        }
      )
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: 'top 82%', toggleActions: 'play none none none' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const active = addresses[activeIdx]
  const waText = encodeURIComponent(`Bonjour Me Gusto ${active?.ville}, je voudrais commander !`)

  return (
    <section
      ref={sectionRef}
      className="pt-4 pb-20 md:pb-32 px-6"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8 md:mb-10">
          <p ref={taglineRef} className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--accent)' }}>
            — Nos adresses
          </p>
          <h2 ref={headingRef} className="font-display italic font-bold leading-none" style={{ color: 'var(--text-primary)', fontSize: 'clamp(2.3rem, 6vw, 5rem)' }}>
            Où nous<br />
            <span style={{ color: 'var(--accent)' }}>trouver</span>
          </h2>
        </div>

        {/* Tabs + Map */}
        <div className="flex flex-col lg:flex-row gap-0">

          {/* Colonne gauche — Tabs */}
          <div className="lg:w-[380px] shrink-0 flex flex-col">
            {addresses.map((addr, i) => (
              <button
                key={addr.id}
                onClick={() => setActiveIdx(i)}
                className="group text-left py-5 md:py-6 px-0 transition-all duration-300 flex items-center gap-4"
                style={{ borderBottom: '1px solid var(--border-color)' }}
              >
                {/* Indicateur */}
                <div
                  className="w-2 h-2 rounded-full shrink-0 transition-all duration-300"
                  style={{
                    backgroundColor: activeIdx === i ? 'var(--accent)' : 'transparent',
                    border: activeIdx === i ? 'none' : '1px solid var(--border-color)',
                  }}
                />

                <div className="flex-1 min-w-0">
                  <h3
                    className="font-display italic text-xl transition-colors duration-300"
                    style={{ color: activeIdx === i ? 'var(--accent)' : 'var(--text-primary)' }}
                  >
                    {addr.ville}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                    <span className="font-body text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {addr.adresse}
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--text-secondary)', opacity: 0.5 }}>
                      {addr.horaires}
                    </span>
                  </div>
                </div>

                <ChevronRight
                  size={14}
                  className="shrink-0 transition-all duration-300"
                  style={{
                    color: 'var(--accent)',
                    opacity: activeIdx === i ? 1 : 0,
                    transform: activeIdx === i ? 'translateX(0)' : 'translateX(-6px)',
                  }}
                />
              </button>
            ))}

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${menuData.restaurant.whatsapp}?text=${waText}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full mt-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 hover:opacity-85"
              style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
            >
              Commander — {active?.ville}
            </a>
          </div>

          {/* Colonne droite — Map */}
          <div
            className="flex-1 lg:ml-10 mt-6 lg:mt-0 relative rounded-2xl overflow-hidden min-h-[320px] lg:min-h-[420px]"
            style={{ border: '1px solid var(--border-color)' }}
          >
            <iframe
              key={activeIdx}
              src={LOCATIONS[activeIdx].embed}
              className="absolute inset-0 w-full h-full"
              style={{ border: 'none', display: 'block', filter: 'grayscale(20%)' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title={`Carte Me Gusto ${LOCATIONS[activeIdx].label}`}
            />
            <a
              href={LOCATIONS[activeIdx].maps}
              target="_blank" rel="noopener noreferrer"
              className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 hover:opacity-90"
              style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--accent)', border: '1px solid var(--border-color)', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
            >
              <ArrowUpRight size={12} />
              Ouvrir Maps
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}