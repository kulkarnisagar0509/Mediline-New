import { useRef } from 'react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'

/**
 * Animated numeric counter driven by ScrollTrigger.
 * Runs once on enter; renders the final value immediately under
 * prefers-reduced-motion so the number is never withheld from the user.
 */
export default function Counter({ value, suffix = '', prefix = '', duration = 1.8, className }) {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const el = rootRef.current
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!el || reduced) {
        el.textContent = `${prefix}${value.toLocaleString('en-CA')}${suffix}`
        return
      }

      const state = { n: 0 }
      const fmt = (n) => Math.round(n).toLocaleString('en-CA')
      gsap.to(state, {
        n: value,
        duration,
        ease: EASE.out,
        onUpdate: () => {
          el.textContent = `${prefix}${fmt(state.n)}${suffix}`
        },
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
    },
    { scope: rootRef, dependencies: [value] },
  )

  return (
    <span ref={rootRef} className={className}>
      {`${prefix}0${suffix}`}
    </span>
  )
}