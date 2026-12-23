import Icon from './Icons.jsx'
import useBetween from '../lib/useBetween.js'

// Round WhatsApp button fixed to the bottom-right corner; it stays in view while the page scrolls.
// Laptops: it shows its words past the first screen, and on hover. Phones use PhoneBar instead. Hidden until a real WhatsApp link is set (not "#").
export default function WhatsAppFloat({ data, links }) {
  const wide = useBetween()
  if (!data.label || !links.whatsapp || links.whatsapp === '#') return null
  return (
    <a className={`wa-float${wide ? ' wide' : ''}`} href={links.whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp" aria-label={data.label}>
      <Icon name="whatsappLogo" size={32} fill />
      <span className="wa-float-label">{data.label}</span>
    </a>
  )
}
