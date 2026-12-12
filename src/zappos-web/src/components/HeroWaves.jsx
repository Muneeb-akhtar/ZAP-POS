import { useEffect, useRef } from 'react'

// A soft network of glowing points joined by thin lines ("every branch, connected"), drifting very slowly behind the monitor.
// Canvas, about 30 frames a second, paused when off screen, a single still frame with reduced motion.
const N = 64
const LINK = 0.24 // how far apart (share of the width) two points can be and still be joined

// fixed pseudo-random start spots, so every visit looks the same
function seed() {
  const pts = []
  let s = 7
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < N; i++) {
    pts.push({ x: rnd(), y: rnd(), ph: rnd() * 6.28, sp: 0.15 + rnd() * 0.2, z: rnd() })
  }
  return pts
}

export default function HeroWaves() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pts = seed()
    let w = 0, h = 0, raf = 0, last = 0, on = true

    const size = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (ms) => {
      const t = ms / 1000
      const dark = document.documentElement.getAttribute('data-theme') === 'dark'
      const rgb = dark ? '120,190,255' : '11,132,240'
      const k = dark ? 1 : 0.42 // light mode: much softer
      ctx.clearRect(0, 0, w, h)
      const p = pts.map((q) => ({
        x: (q.x + Math.sin(t * q.sp * (dark ? 1 : 0.6) + q.ph) * 0.03) * w,
        y: (q.y + Math.cos(t * q.sp * 0.8 * (dark ? 1 : 0.6) + q.ph) * 0.03) * h,
        z: q.z,
      }))
      // thin lines, fading with distance
      ctx.lineWidth = 1
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const d = Math.hypot(p[i].x - p[j].x, p[i].y - p[j].y) / w
          if (d > LINK) continue
          const a = (1 - d / LINK) * 0.95 * k * (0.5 + 0.5 * Math.min(p[i].z, p[j].z))
          ctx.strokeStyle = `rgba(${rgb},${a})`
          ctx.beginPath(); ctx.moveTo(p[i].x, p[i].y); ctx.lineTo(p[j].x, p[j].y); ctx.stroke()
        }
      }
      // soft glowing points; far ones (low z) are larger, fainter and blurrier, like out of focus
      for (const q of p) {
        const r = 2 + q.z * 2
        const glow = r * (3 + (1 - q.z) * 3)
        const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, glow)
        g.addColorStop(0, `rgba(${rgb},${(0.5 + q.z * 0.45) * k})`)
        g.addColorStop(1, `rgba(${rgb},0)`)
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(q.x, q.y, glow, 0, 6.2832); ctx.fill()
        if (q.z > 0.35) {
          ctx.fillStyle = `rgba(${dark ? '215,238,255' : '255,255,255'},${(dark ? 0.9 : 0.7) * k})`
          ctx.beginPath(); ctx.arc(q.x, q.y, r * 0.55, 0, 6.2832); ctx.fill()
        }
      }
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!on || now - last < 33) return
      last = now
      draw(now)
    }

    size()
    draw(0)
    const ro = new ResizeObserver(() => { size(); draw(last) })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting })
    io.observe(cv)
    if (!still) raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [])

  return <canvas ref={ref} className="hero-waves" aria-hidden="true" />
}
