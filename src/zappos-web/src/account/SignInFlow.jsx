import { useEffect, useRef, useState } from 'react'
import { phoneKey, supabase } from '../admin/biz.js'
import { BOLT_BRANCHES, BOLT_FAR, BOLT_MAIN } from './bolts.js'

// The owner app's opening and sign-in (design approved 6 Dec 2026, "ZAP POS sign-in screens preview"):
// a lightning strike that becomes the ZAP logo, then a welcome screen with the billing screen on a counter,
// then Log in / Register screens that slide in. While a login or sign-up is on its way, the form blurs and a
// small bolt keeps striking the logo. Text: `account` in landing-content.json. Styles: "Sign-in flow" in admin.css.
// The account rules (sign-up metadata, wrong-login messages, reset links) are the same as before this look.

const reduceMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
const INTRO_KEY = 'zap-intro-seen'
// The intro plays once each time the app is opened (sessionStorage ends with the tab or the installed app).
export const introDue = () => {
  if (reduceMotion()) return false
  try { return sessionStorage.getItem(INTRO_KEY) !== '1' } catch { return true }
}

// The ZAP logo as on the website (Icons.jsx Logo), with ids of its own so two copies on one page don't clash.
function ZapMark({ size, id, className = '', draw = false }) {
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

const Sparks = ({ className }) => (
  <svg className={className} viewBox="0 0 190 190" aria-hidden="true">
    <g fill="none" stroke="#ffd60a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 60 l10 6 -6 8 12 5" /><path d="M160 58 l-11 5 7 9 -12 4" /><path d="M28 132 l12 -3 -3 10 11 -2" />
      <path d="M162 130 l-12 -4 4 10 -11 -3" /><path d="M95 8 l-4 12 8 0 -5 12" /><path d="M95 182 l4 -12 -8 0 5 -12" />
    </g>
  </svg>
)

// Opening: strike, flash, the logo drawing itself where the bolt lands, then a white wave opens the app.
export function Intro({ t, onDone }) {
  useEffect(() => {
    try { sessionStorage.setItem(INTRO_KEY, '1') } catch { /* private mode: plays again next time */ }
    const timer = setTimeout(onDone, 3950)
    return () => clearTimeout(timer)
  }, [])
  return (
    <div className="sf-intro" role="img" aria-label={t.introName}>
      <div className="sf-shake">
        <div className="sf-sky">
          <svg className="sf-bolts" width="390" height="844" viewBox="0 0 390 844" aria-hidden="true">
            <defs><filter id="sf-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter></defs>
            <g className="sf-zap" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={BOLT_MAIN} stroke="#7cc4ff" strokeWidth="14" filter="url(#sf-glow)" />
              <path d={BOLT_MAIN} stroke="#fff" strokeWidth="3.2" />
              {BOLT_BRANCHES.map((d, i) => <path key={i} d={d} stroke="#fff" strokeWidth={1.7 - i * 0.2} />)}
            </g>
            <g className="sf-zap2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {BOLT_FAR.map((d, i) => <g key={i}><path d={d} stroke="#7cc4ff" strokeWidth="8" filter="url(#sf-glow)" /><path d={d} stroke="#dcefff" strokeWidth="1.4" /></g>)}
            </g>
          </svg>
        </div>
        <div className="sf-intro-logo">
          <Sparks className="sf-crackle" />
          <ZapMark size={112} id="sf-g-intro" className="sf-glow" draw />
        </div>
        <div className="sf-intro-words">
          <b>{t.introName}</b>
          <span>{t.introTagline}</span>
        </div>
      </div>
      <div className="sf-flash" />
      <div className="sf-wave" />
    </div>
  )
}

// Frosted cover with a small bolt striking the logo: a login on its way, or the app opening.
export function Loading({ title, text }) {
  return (
    <div className="sf-loading" role="status" aria-live="polite">
      <div className="sf-loading-mark">
        <svg className="sf-mini" width="60" height="70" viewBox="0 0 60 70" aria-hidden="true">
          <path d="M40 0 L30 26 L40 32 L24 52 L30 56 L20 70" fill="none" stroke="#ffd60a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <ZapMark size={64} id="sf-g-load" className="sf-glow" />
      </div>
      <b>{title}</b>
      {text && <span>{text}</span>}
    </div>
  )
}

// The billing screen on a counter, with a printed receipt and the "Works offline" tag (welcome screen picture).
// Drawn at 390 x 420 and scaled to fit its box (up to 1.35x), so it is never cut off on a short or wide screen.
function Scene({ t }) {
  const r = t.heroReceipt
  const box = useRef(null)
  useEffect(() => {
    const el = box.current
    if (!el || typeof ResizeObserver !== 'function') return
    const fit = () => el.style.setProperty('--s', Math.max(0.5, Math.min(1.35, (el.clientHeight - 8) / 420, (el.clientWidth - 24) / 400)).toFixed(3))
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="sf-scene-box" ref={box}><div className="sf-scene">
      <div className="sf-counter" />
      <div className="sf-monitor"><img src="/media/zap-pos-billing-screen.jpg" alt={t.heroAlt} width="314" height="166" /><i className="sf-shine" /></div>
      <div className="sf-neck" /><div className="sf-base" />
      <div className="sf-receipt-float"><div className="sf-receipt" aria-hidden="true">
        <b className="c">{r.title}</b><span className="c m">{r.sub}</span><hr />
        {r.lines.map(([a, b]) => <span key={a} className="row"><span>{a}</span><span>{b}</span></span>)}
        <hr /><span className="row tot"><span>{r.totalLabel}</span><span>{r.total}</span></span>
        <span className="row m"><span>{r.paidLabel}</span><span>{r.paid}</span></span>
        <svg width="30" height="30" viewBox="0 0 7 7"><path d="M0 0h3v3H0zM4 0h3v3H4zM0 4h3v3H0zM4 4h1v1H4zM6 4h1v1H6zM5 5h1v1H5zM4 6h1v1H4zM6 6h1v1H6z" fill="currentColor" /><path d="M1 1h1v1H1zM5 1h1v1H5zM1 5h1v1H1z" fill="#fffdf8" /></svg>
        <span className="c m s">{r.footer}</span>
      </div></div>
      <div className="sf-chip-float"><span className="sf-chip"><svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h8l-2 8 10-12h-8z" fill="currentColor" /></svg>{t.worksOffline}</span></div>
    </div></div>
  )
}

const Eye = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></svg>
)

function Field({ label, delay, eye, shown, onEye, eyeLabel, ...input }) {
  return (
    <label className="sf-field sf-up" style={{ animationDelay: `${delay}s` }}>
      <span className="sf-sr">{label}</span>
      <input className="sf-input" placeholder={label} {...input} type={eye ? (shown ? 'text' : 'password') : input.type} />
      {eye && <button type="button" className="sf-eye" aria-label={eyeLabel} aria-pressed={shown} onClick={onEye}><Eye /></button>}
    </label>
  )
}

const BackButton = ({ label, onClick }) => (
  <button type="button" className="sf-back" aria-label={label} onClick={onClick}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
  </button>
)

// A dropped connection shows as "Failed to fetch"; say it plainly instead.
const offline = (msg) => /failed to fetch|network|load failed/i.test(msg)
const fill = (text, vals) => text.replace(/\{(\w+)\}/g, (_, k) => vals[k] ?? '')

// Welcome → Log in / Register (and Forgot password) with slide-in screens. `start` is 'login' or 'signup' (from #signup).
// `getApp` ('android' / 'iphone'): a computer that came from the home page's app buttons first sees how to get the
// app on the phone (QR code that opens this page there), with a way on to log in here.
export default function SignInFlow({ t, links, start, install, getApp, demoUrl }) {
  const [screen, setScreen] = useState(getApp ? 'getapp' : start === 'signup' ? 'signup' : 'welcome')
  const [dir, setDir] = useState('none') // none / fwd / back: which way the next screen slides in
  const [f, setF] = useState({ name: '', phone: '', shop: '', email: '', password: '', confirm: '' })
  const [show, setShow] = useState({ p: false, c: false })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')
  const top = useRef(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const email = f.email.trim().toLowerCase()

  const go = (to, way) => () => { setError(''); setShow({ p: false, c: false }); setDir(way); setScreen(to); setSent('') }
  useEffect(() => { top.current?.scrollTo?.(0, 0) }, [screen])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (screen === 'signup') {
      if (phoneKey(f.phone).length < 10 || phoneKey(f.phone).length > 13) { setError(t.phoneError); return }
      if (f.password !== f.confirm) { setError(t.passwordMismatch); return }
    }
    setBusy(true)
    const back = `${location.origin}/account/`
    if (screen === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password: f.password })
      if (error) setError(offline(error.message) ? t.noInternet : /confirm/i.test(error.message) ? t.notConfirmed : error.message === 'Invalid login credentials' ? t.wrongLogin : error.message)
      // success: AccountApp swaps to the owner console when the session arrives; the cover stays until then
      else return
    } else if (screen === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email, password: f.password,
        options: { emailRedirectTo: back, data: { name: f.name.trim(), phone: f.phone.trim(), shop: f.shop.trim(), city: '' } },
      })
      if (error) setError(offline(error.message) ? t.noInternet : /already registered/i.test(error.message) ? t.emailTaken : /database error/i.test(error.message) ? t.shopTaken : error.message)
      else if (data.user && !data.user.identities?.length) setError(t.emailTaken) // existing email (Supabase hides it)
      else if (!data.session) setSent(email) // email confirmation is on
      else return
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: back })
      if (error) setError(offline(error.message) ? t.noInternet : error.message); else setSent(email)
    }
    setBusy(false)
  }

  // Google: Supabase opens Google, then brings the person back to this page with a session (same account table as email + password)
  const google = async () => {
    setError(''); setBusy(true)
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/account/` } })
    if (error) { setError(offline(error.message) ? t.noInternet : t.googleFailed); setBusy(false) }
  }

  const slide = dir === 'fwd' ? 'sf-in-fwd' : dir === 'back' ? 'sf-in-back' : ''
  const loadingTitle = screen === 'login' ? t.loggingIn : screen === 'signup' ? t.creatingAccount : t.sendingLink

  let panel
  if (sent) {
    panel = (
      <div className={`sf-form ${slide}`} key={`sent-${screen}`}>
        <BackButton label={t.back} onClick={go('login', 'back')} />
        <h1 className="sf-h1 sf-up">{screen === 'forgot' ? t.forgotTitle : t.checkEmailTitle}</h1>
        <p className="sf-p sf-up" style={{ animationDelay: '.2s' }}>{screen === 'forgot' ? t.forgotSent : fill(t.checkEmailText, { email: sent })}</p>
        <button type="button" className="sf-btn sf-up" style={{ animationDelay: '.35s' }} onClick={go('login', 'back')}>{t.backToLogin}</button>
      </div>
    )
  } else if (screen === 'getapp') {
    const g = t.getApp
    panel = (
      <div className={`sf-getapp ${slide}`} key="getapp">
        <h1 className="sf-h1 sf-up">{getApp === 'iphone' ? g.iphoneTitle : g.androidTitle}</h1>
        <p className="sf-p sf-up" style={{ animationDelay: '.15s' }}>{g.text}</p>
        <div className="sf-qr-row sf-up" style={{ animationDelay: '.3s' }}>
          <img className="sf-qr" src={`/account/qr-${getApp === 'iphone' ? 'iphone' : 'android'}.svg`} alt={g.qrAlt} width="168" height="168" />
          <ol className="sf-steps">{(getApp === 'iphone' ? g.iphone : g.android).map((step, i) => <li key={step}><span>{i + 1}</span>{step}</li>)}</ol>
        </div>
        <p className="sf-hint sf-up" style={{ animationDelay: '.45s' }}>{g.orType}</p>
        <button type="button" className="sf-btn sf-btn-line sf-up" style={{ animationDelay: '.6s' }} onClick={go('welcome', 'fwd')}>{g.loginInstead}</button>
      </div>
    )
  } else if (screen === 'welcome') {
    panel = (
      <div className={`sf-welcome ${slide}`} key="welcome">
        <ZapMark size={60} id="sf-g-welcome" className="sf-pop" />
        <b className="sf-name sf-up" style={{ animationDelay: '.7s' }}>{t.introName}</b>
        <span className="sf-sub sf-up" style={{ animationDelay: '.8s' }}>{t.welcomeText}</span>
        <button type="button" className="sf-btn sf-up" style={{ animationDelay: '.95s' }} onClick={go('login', 'fwd')}>{t.welcomeLogin}</button>
        <button type="button" className="sf-btn sf-btn-line sf-up" style={{ animationDelay: '1.15s' }} onClick={go('signup', 'fwd')}>{t.welcomeRegister}</button>
        <a className="sf-link sf-up" style={{ animationDelay: '1.35s' }} href={links.whatsapp} data-track="demo" target="_blank" rel="noopener noreferrer"
           onClick={(e) => { if (demoUrl) { e.preventDefault(); window.open(demoUrl(), '_blank', 'noopener') } }}>{t.demoLink}</a>
      </div>
    )
  } else {
    const login = screen === 'login', signup = screen === 'signup'
    panel = (
      <form className={`sf-form ${slide}`} key={screen} onSubmit={submit}>
        <BackButton label={t.back} onClick={go(screen === 'forgot' ? 'login' : 'welcome', 'back')} />
        <h1 className="sf-h1 sf-up">{login ? t.loginHeading : signup ? t.signupHeading : t.forgotTitle}</h1>
        {screen === 'forgot' && <p className="sf-p sf-up" style={{ animationDelay: '.2s' }}>{t.forgotText}</p>}
        <div className="sf-fields">
          {signup && <>
            <Field label={t.namePlaceholder} delay={0.55} required minLength={2} maxLength={80} autoComplete="name" value={f.name} onChange={set('name')} />
            <Field label={t.shopPlaceholder} delay={0.65} maxLength={100} autoComplete="organization" value={f.shop} onChange={set('shop')} />
            <Field label={t.phoneLabel} delay={0.75} required type="tel" inputMode="tel" maxLength={20} autoComplete="tel" value={f.phone} onChange={set('phone')} />
          </>}
          <Field label={signup ? t.emailLabel : t.emailPlaceholder} delay={signup ? 0.85 : 0.55} required type="email" maxLength={120} autoComplete="email" value={f.email} onChange={set('email')} />
          {screen !== 'forgot' && (
            <Field label={signup ? t.passwordLabel : t.passwordPlaceholder} delay={signup ? 0.95 : 0.67} required minLength={signup ? 8 : undefined}
              autoComplete={signup ? 'new-password' : 'current-password'} value={f.password} onChange={set('password')}
              eye shown={show.p} onEye={() => setShow({ ...show, p: !show.p })} eyeLabel={t.showPassword} />
          )}
          {signup && (
            <Field label={t.confirmLabel} delay={1.05} required minLength={8} autoComplete="new-password" value={f.confirm} onChange={set('confirm')}
              eye shown={show.c} onEye={() => setShow({ ...show, c: !show.c })} eyeLabel={t.showPassword} />
          )}
          {signup && <small className="sf-hint sf-up" style={{ animationDelay: '1.1s' }}>{t.passwordHint}</small>}
          {login && <button type="button" className="sf-forgot sf-up" style={{ animationDelay: '.8s' }} onClick={go('forgot', 'fwd')}>{t.forgotLink}</button>}
        </div>
        {error && <p className="sf-error" role="alert">{error}</p>}
        <button className="sf-btn sf-up" style={{ animationDelay: signup ? '1.2s' : '.95s' }} disabled={busy}>
          {login ? t.loginButton : signup ? t.signupButton : t.forgotButton}
        </button>
        {t.googleLogin && screen !== 'forgot' && (
          <>
            <p className="sf-or sf-up" style={{ animationDelay: signup ? '1.25s' : '1s' }}><span>{t.orText}</span></p>
            <button type="button" className="sf-btn sf-btn-line sf-google sf-up" style={{ animationDelay: signup ? '1.3s' : '1.05s' }} disabled={busy} onClick={google}>
              <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
              {t.googleButton}
            </button>
          </>
        )}
        <div className="sf-grow" />
        {screen !== 'forgot' && (
          <p className="sf-switch sf-up" style={{ animationDelay: signup ? '1.35s' : '1.15s' }}>
            {login ? t.noAccount : t.haveAccount}{' '}
            <button type="button" onClick={go(login ? 'signup' : 'login', login ? 'fwd' : 'back')}>{login ? t.registerNow : t.loginNow}</button>
          </p>
        )}
      </form>
    )
  }

  return (
    <div className={`sf ${(screen === 'welcome' || screen === 'getapp') && !sent ? 'sf-at-welcome' : ''}`} ref={top}>
      <div className="sf-hero">
        <div className="sf-hero-words">
          <h2>{t.heroTitle}</h2>
          <p>{t.heroText}</p>
        </div>
        <Scene t={t} />
      </div>
      <div className="sf-panel">
        {panel}
        {install && <div className="sf-install">{install}</div>}
      </div>
      {busy && <Loading title={loadingTitle} text={screen === 'forgot' ? '' : t.loadingText} />}
    </div>
  )
}
