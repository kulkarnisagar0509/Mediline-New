import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUpIcon } from 'lucide-react'

/**
 * Floating scroll-to-top button, plus route-change scroll management:
 * resets to the top on navigation and honours #hash anchors (e.g. the
 * footer's /about#team link).
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target page's sections exist before anchoring.
      requestAnimationFrame(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo({ top: 0, behavior: 'auto' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname, hash])

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 400)
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollUp}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 flex size-12 items-center justify-center rounded-full bg-med-blue text-white shadow-[0_2px_8px_rgba(0,104,181,0.3),0_8px_24px_rgba(0,104,181,0.2)] transition-all duration-300 hover:bg-med-blue-dark hover:shadow-[0_2px_12px_rgba(0,104,181,0.4),0_12px_32px_rgba(0,104,181,0.25)] active:scale-95 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <ArrowUpIcon className="size-5" aria-hidden />
    </button>
  )
}