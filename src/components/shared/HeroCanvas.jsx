import { useRef } from 'react'
import { useGSAP } from '@/lib/gsap'

/**
 * Lightweight ambient canvas for the hero: slow-drifting aurora orbs.
 * Canvas 2D (no WebGL payload), DPR-aware, pauses when the tab is hidden,
 * renders a single static frame under reduced motion.
 */
export default function HeroCanvas() {
  const canvasRef = useRef(null)

  useGSAP(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const orbs = [
      { x: 0.72, y: 0.24, r: 0.34, rgb: [41, 168, 224], a: 0.16, dx: 0.05, dy: 0.04 },
      { x: 0.16, y: 0.78, r: 0.3, rgb: [107, 203, 45], a: 0.1, dx: -0.04, dy: -0.03 },
      { x: 0.48, y: 0.52, r: 0.42, rgb: [0, 104, 181], a: 0.14, dx: 0.03, dy: -0.05 },
    ]

    let raf = 0
    let running = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t) => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      for (const o of orbs) {
        const x = (o.x + Math.sin(t * 0.0002 * (o.dx * 20)) * o.dx) * w
        const y = (o.y + Math.cos(t * 0.0002 * (o.dy * 20)) * o.dy) * h
        const r = o.r * Math.min(w, h)
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
        const [cr, cg, cb] = o.rgb
        grad.addColorStop(0, `rgba(${cr},${cg},${cb},${o.a})`)
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`)
        ctx.fillStyle = grad
        ctx.fillRect(x - r, y - r, r * 2, r * 2)
      }
    }

    const loop = (t) => {
      if (!running) return
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (reduced) return
      running = !document.hidden
      if (running) raf = requestAnimationFrame(loop)
    }

    const onResize = () => {
      resize()
      if (reduced) draw(0)
    }

    resize()
    if (reduced) {
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
      document.addEventListener('visibilitychange', onVisibility)
    }
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, { scope: canvasRef })

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  )
}