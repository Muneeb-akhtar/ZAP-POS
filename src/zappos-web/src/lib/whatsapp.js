// The WhatsApp chat every "demo" or "message us" click opens: the shop's number with the message already typed (owner request, 17 Dec 2026).
// A short reference code ends the message. The click is saved with that code, the page and the button's place
// (events.ref / events.spot), so the owner can look a chat up in Admin → Analytics.
// Text: `demoWhatsApp` in landing-content.json (message = demo buttons, planMessage = a plan's button, askMessage = the WhatsApp buttons).

// 03390035603 → 923390035603 for wa.me links
export const waNumber = (p = '') => { const d = p.replace(/\D/g, ''); return d.startsWith('0') ? `92${d.slice(1)}` : d }

export const refCode = () => 'ZP-' + Array.from({ length: 5 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')

// Where the tapped button sits, in words the owner reads in the admin. First match wins.
const SPOTS = [
  ['.phone-bar', 'Bottom bar on phones'], ['.wa-float', 'Round WhatsApp button'], ['.hero-stores', 'Badge under the top buttons'],
  ['.hero, .ip-hero', 'Top of the page'], ['#video', 'Under the video'], ['#pricing, .rp-cta', 'Price cards'], ['#faq', 'Questions'],
  ['.final-actions, .final-stores', 'Closing section'], ['footer', 'Footer'],
]
export const spotOf = (el) => SPOTS.find(([sel]) => el.closest(sel))?.[1] ?? 'Middle of the page'

/** kind: 'demo' (default), 'ask' (general WhatsApp buttons); a plan name picks that plan's message. */
export function whatsappUrl(content, { plan = null, kind = 'demo', ref = refCode() } = {}) {
  const d = content.demoWhatsApp
  const template = plan ? d.planMessage.replace('{plan}', plan) : kind === 'ask' ? (d.askMessage ?? d.message) : d.message
  return `https://wa.me/${waNumber(content.brand.phone)}?text=${encodeURIComponent(template.replace('{ref}', ref))}`
}
