// src/components/WhatsAppBtn.jsx
import { MessageCircle } from 'lucide-react'
import menuData from '../data/menu.json'

const WHATSAPP_MESSAGE = encodeURIComponent('Bonjour Me Gusto ! Je souhaite passer commande.')
const HREF = `https://wa.me/${menuData.restaurant.whatsapp}?text=${WHATSAPP_MESSAGE}`

// Bouton inline — utilisé dans le Footer
export function WhatsAppInline() {
  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-body text-sm font-medium tracking-wide transition-all duration-300"
      style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
      onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
      onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
    >
      <MessageCircle size={16} />
      Commander sur WhatsApp
    </a>
  )
}

// Bouton flottant fixe (non utilisé actuellement dans App.jsx)
export default function WhatsAppBtn() {
  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Commander sur WhatsApp"
      className="fixed bottom-5 left-5 md:bottom-6 md:left-6 z-50 inline-flex items-center gap-3 p-3.5 md:px-5 md:py-3 rounded-full font-body text-sm font-medium shadow-lg transition-all duration-300"
      style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = '0 12px 28px rgba(200,101,27,0.4)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = ''
      }}
    >
      <MessageCircle size={18} />
      <span className="hidden md:inline">Commander sur WhatsApp</span>
    </a>
  )
}