// src/components/WhatsAppBtn.jsx
import { MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '+2250000000000'
const WHATSAPP_MESSAGE = encodeURIComponent('Bonjour Me Gusto ! Je souhaite passer commande.')
const HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

// Bouton inline — utilisé dans le Footer
export function WhatsAppInline() {
  return (
    
    <a  href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-body text-sm font-medium tracking-wide transition-all duration-300"
      style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >
      <MessageCircle size={16} />
      Commander sur WhatsApp
    </a>
  )
}

// Bouton flottant fixe — utilisé dans App.jsx
export default function WhatsAppBtn() {
  return (
    
    <a  href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-3 px-5 py-3 rounded-full font-body text-sm font-medium shadow-lg transition-all duration-300"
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
      <MessageCircle size={16} />
      Commander sur WhatsApp
    </a>
  )
}