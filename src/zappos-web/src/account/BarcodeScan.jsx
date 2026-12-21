import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from '../components/Icons.jsx'

// The phone camera reads a product's barcode and hands the number back (the Add product sheet's Scan button).
// The camera is asked for only when this opens, so the browser's permission question comes after the tap.
// Reader: the browser's own BarcodeDetector where it reads every format below (Chrome on Android); otherwise
// @zxing/library, loaded only then (iPhone Safari has no BarcodeDetector). Both look at the box in the middle.
// onClose(true) means the person chose to type the number instead, so the Barcode box gets the focus.
// A number is used once the same one is read twice, so a half-seen code can't slip in.
// Texts: account.owner.app.scan* in landing-content.json. Styles: "Barcode scanner" in the owner app block of admin/admin.css.

const FORMATS = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128']   // what shops' products carry

async function nativeReader() {
  if (!('BarcodeDetector' in window)) return null
  try {
    const have = await window.BarcodeDetector.getSupportedFormats()
    if (!FORMATS.every((f) => have.includes(f))) return null
    const detector = new window.BarcodeDetector({ formats: FORMATS })
    return async (video) => (await detector.detect(video))[0]?.rawValue ?? null
  } catch { return null }
}

async function zxingReader() {
  const { BarcodeFormat, BinaryBitmap, DecodeHintType, HybridBinarizer, MultiFormatReader, RGBLuminanceSource } = await import('@zxing/library')
  const reader = new MultiFormatReader()
  reader.setHints(new Map([
    [DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E, BarcodeFormat.CODE_128]],
    [DecodeHintType.TRY_HARDER, true],
  ]))
  const canvas = document.createElement('canvas')
  const g = canvas.getContext('2d', { willReadFrequently: true })
  let turn = 0
  return async (video) => {
    const vw = video.videoWidth, vh = video.videoHeight
    if (!vw || !vh) return null
    // The middle band, where the box is drawn, 40% tall and at most 960 px wide so a phone keeps up. Its width takes
    // turns between 85% and 55%: a code that fills only part of the wide band is often found in the narrow one.
    const sw = Math.round(vw * (turn++ % 2 ? 0.55 : 0.85)), sh = Math.round(vh * 0.4)
    const scale = Math.min(1, 960 / sw)
    const w = Math.round(sw * scale), h = Math.round(sh * scale)
    canvas.width = w; canvas.height = h
    g.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, w, h)
    const px = g.getImageData(0, 0, w, h).data
    const lum = new Uint8ClampedArray(w * h)
    for (let i = 0, j = 0; i < lum.length; i++, j += 4) lum[i] = (px[j] + 2 * px[j + 1] + px[j + 2]) >> 2
    try { return reader.decodeWithState(new BinaryBitmap(new HybridBinarizer(new RGBLuminanceSource(lum, w, h)))).getText() }
    catch { return null } finally { reader.reset() }
  }
}

// Why the camera couldn't start, as a key of the texts below.
function why(err) {
  const n = err?.name
  if (n === 'NotAllowedError' || n === 'SecurityError') return 'scanDenied'
  if (n === 'NotReadableError' || n === 'AbortError') return 'scanBusy'
  if (n === 'NotFoundError' || n === 'OverconstrainedError' || n === 'NotSupportedError' || n === 'NoCamera') return 'scanNoCamera'
  return 'scanFailed'
}

export default function BarcodeScan({ a, onCode, onClose }) {
  const video = useRef(null)
  const done = useRef(onCode); done.current = onCode   // the latest callbacks, so a parent re-render doesn't restart the camera
  const close = useRef(onClose); close.current = onClose
  const [state, setState] = useState('starting')   // starting | live | an error key (scanDenied, scanNoCamera, scanBusy, scanFailed)

  useEffect(() => {
    let stream = null, stopped = false, timer = null, last = null
    const stop = () => { stopped = true; clearTimeout(timer); stream?.getTracks().forEach((t) => t.stop()) }
    ;(async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('no camera'), { name: 'NoCamera' })
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } })
        if (stopped) { stream.getTracks().forEach((t) => t.stop()); return }
        const track = stream.getVideoTracks()[0]
        if (track?.getCapabilities?.().focusMode?.includes('continuous')) track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {})
        const v = video.current
        v.srcObject = stream
        await v.play()
        const read = (await nativeReader()) ?? (await zxingReader())
        if (stopped) return
        setState('live')
        const tick = async () => {
          if (stopped) return
          let code = null
          try { code = (await read(v))?.trim() || null } catch { code = null }
          if (stopped) return
          if (code && code === last) {   // the same number twice (a miss in between doesn't count against it)
            stop()
            navigator.vibrate?.(60)
            done.current(code.slice(0, 40))
            return
          }
          if (code) last = code
          timer = setTimeout(tick, 120)
        }
        tick()
      } catch (err) {
        if (!stopped) { stop(); setState(why(err)) }
      }
    })()
    return stop
  }, [])

  // Escape closes the scanner only, not the Add product sheet under it.
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); close.current() } }
    window.addEventListener('keydown', esc, true)
    return () => window.removeEventListener('keydown', esc, true)
  }, [])

  const failed = state !== 'starting' && state !== 'live'
  return createPortal(
    <div className="pa-scan-screen" role="dialog" aria-modal="true" aria-label={a.scanTitle} onClick={(e) => e.stopPropagation()}>
      <video ref={video} muted playsInline autoPlay aria-hidden="true" className={state === 'live' ? 'on' : ''} />
      <div className="pa-scan-top">
        <h2>{a.scanTitle}</h2>
        <button type="button" className="pa-scan-close" onClick={() => onClose()} aria-label={a.scanCancel}><Icon name="close" size={20} /></button>
      </div>
      {!failed && <div className="pa-scan-box" aria-hidden="true"><span /></div>}
      <div className="pa-scan-foot">
        {failed ? <>
          <p role="alert">{a[state]}</p>
          <button type="button" className="btn btn-primary btn-block" onClick={() => onClose(true)}>{a.scanTypeInstead}</button>
        </> : <>
          <p aria-live="polite">{state === 'live' ? a.scanHint : a.scanStarting}</p>
          <button type="button" className="btn btn-outline btn-block" onClick={() => onClose()}>{a.scanCancel}</button>
        </>}
      </div>
    </div>,
    document.body,
  )
}
