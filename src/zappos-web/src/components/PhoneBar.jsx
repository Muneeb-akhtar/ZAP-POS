import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'
import { telHref } from '../lib/phone.js'

// Phones only (CSS): two big buttons along the bottom, WhatsApp demo and Call. They slide in once the first screen's own
// buttons have scrolled away, and leave again at the closing section, which has the same buttons. Replaces the round
// WhatsApp button there. Clicks count as "demo" and "call", like every other such button.
export default function PhoneBar({ data, links, phone }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const actions = document.querySelector('.hero-actions, .ip-actions'), end = document.querySelector('.final')
    if (!actions) return undefined
    const check = () => setShow(actions.getBoundingClientRect().bottom < 0 && !(end && end.getBoundingClientRect().top < innerHeight * 0.7))
    check()
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [])
  const tel = telHref(phone)
  return (
    <div className={`phone-bar${show ? ' show' : ''}`}>
      <a href={links.demo} data-track="demo" className="btn btn-wa"><Icon name="whatsappLogo" size={22} fill /> {data.demo}</a>
      {tel && <a href={tel} data-track="call" className="btn btn-outline"><Icon name="phone" size={18} /> {data.call}</a>}
    </div>
  )
}
