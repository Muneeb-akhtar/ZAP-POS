import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'

// The one waiting screen of the account and admin pages (approved 24 Dec 2026): a slow yellow bolt strikes the ZAP
// logo over a thin moving line. Offline is its other face: no connection, tries again by itself every 10 seconds.
// Styles: "Loading screen" in admin.css.

export function ZapMark({ size, id, className = '', draw = false }) {
  return (
    <svg className={`sf-mark ${className}`} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA0F5" /><stop offset="1" stopColor="#0A5FC0" /></linearGradient>
      </defs>
      <rect className={draw ? 'sf-tile' : undefined} width="32" height="32" rx="8" fill={`url(#${id})`} />
      <path className={draw ? 'sf-boltdraw' : undefined} d="M18 4 8 18h7l-2 10 10-14h-7z" fill="#fff" stroke={draw ? '#fff' : undefined} strokeWidth={draw ? 0.8 : undefined} strokeLinejoin="round" />
    </svg>
  )
}

// cover: laid over the login form (frosted) while a login or sign-up is on its way.
export default function LoadScreen({ title, text, cover = false }) {
  return (
    <div className={`ls ls-load ${cover ? 'ls-cover' : ''}`} role="status" aria-live="polite">
      <div className="ls-mark">
        <svg className="ls-bolt" width="60" height="70" viewBox="0 0 60 70" aria-hidden="true">
          <path d="M40 0 L30 26 L40 32 L24 52 L30 56 L20 70" fill="none" stroke="#ffd60a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <ZapMark size={88} id="ls-g" />
      </div>
      <b className="ls-title">{title.replace(/\.+$/, '')}</b>
      {text && <span className="ls-text">{text}</span>}
      <span className="ls-bar"><i /></span>
    </div>
  )
}

const WAIT = 10
export function Offline({ t, onRetry, children }) {
  const [left, setLeft] = useState(WAIT)
  useEffect(() => {
    const timer = setInterval(() => setLeft((n) => n - 1), 1000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    if (left > 0) return
    setLeft(WAIT)
    if (navigator.onLine !== false) onRetry()
  }, [left])
  return (
    <div className="ls">
      <div className="ls-mark"><ZapMark size={88} id="ls-g" /><span className="ls-off"><Icon name="wifiOff" size={20} /></span></div>
      <b className="ls-title" role="alert">{t.offlineTitle}</b>
      <span className="ls-text">{t.offlineText}</span>
      <div className="ls-row">
        <button className="btn btn-primary btn-lg" onClick={() => { setLeft(WAIT); onRetry() }}>{t.retryButton}</button>
        {children}
      </div>
      <span className="ls-count">{t.retryIn.replace('{n}', Math.max(left, 1))}</span>
    </div>
  )
}
