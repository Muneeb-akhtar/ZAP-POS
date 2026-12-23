import Icon from './Icons.jsx'

// Round WhatsApp button fixed to the bottom-right corner; it stays in view while the page scrolls.
// It stays a circle; its words show only on mouse hover (owner request). Phones use PhoneBar instead. Hidden until a real WhatsApp link is set (not "#").
export default function WhatsAppFloat({ data, links }) {
  if (!data.label || !links.whatsapp || links.whatsapp === '#') return null
  return (
    <a className="wa-float" href={links.whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp" aria-label={data.label}>
      <Icon name="whatsappLogo" size={32} fill />
      <span className="wa-float-label">{data.label}</span>
    </a>
  )
}
