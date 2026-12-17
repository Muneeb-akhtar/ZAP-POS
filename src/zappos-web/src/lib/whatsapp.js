// The WhatsApp chat every "demo" or "message us" click opens: the shop's number with the message already typed (owner request, 17 Dec 2026).
// A short reference code ends the message so the owner can match a chat to the button that sent it (nothing is stored).
// Text: `demoWhatsApp` in landing-content.json (message = demo buttons, planMessage = a plan's button, askMessage = the WhatsApp buttons).

// 03390035603 → 923390035603 for wa.me links
export const waNumber = (p = '') => { const d = p.replace(/\D/g, ''); return d.startsWith('0') ? `92${d.slice(1)}` : d }

const refCode = () => 'ZP-' + Array.from({ length: 5 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')

/** kind: 'demo' (default), 'ask' (general WhatsApp buttons); a plan name picks that plan's message. */
export function whatsappUrl(content, { plan = null, kind = 'demo' } = {}) {
  const d = content.demoWhatsApp
  const template = plan ? d.planMessage.replace('{plan}', plan) : kind === 'ask' ? (d.askMessage ?? d.message) : d.message
  return `https://wa.me/${waNumber(content.brand.phone)}?text=${encodeURIComponent(template.replace('{ref}', refCode()))}`
}
