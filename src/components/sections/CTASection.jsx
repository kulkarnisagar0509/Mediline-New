import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import useLeadStore from '@/store/useLeadStore'

export default function CTASection() {
  const rootRef = useRef(null)
  const openForm = useLeadStore((s) => s.openForm)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-cta-inner] > *', {
        immediateRender: false,
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 78%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#16232f_0%,#1f2d3d_55%,#0f3a63_120%)] py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[12%] size-80 rounded-full bg-med-green/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-[6%] size-72 rounded-full bg-med-blue-light/25 blur-3xl"
      />

      <div data-cta-inner className="relative mx-auto flex   flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-10">
        <h2
          id="cta-heading"
          className="max-w-3xl font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight font-bold tracking-tight text-white"
        >
          Let's Keep Every Shift <span className="text-med-green-light">Covered</span>
        </h2>
        <p className="max-w-2xl text-lg leading-relaxed text-white/70">
          Tell us which positions you need and how many. A staffing coordinator responds within
          one business hour — with real availability, anywhere in Canada.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
          <Button
            size="lg"
            variant="accent"
            onClick={() => openForm()}
            className="group shadow-[0_1px_2px_rgba(77,170,26,0.3),0_6px_20px_rgba(77,170,26,0.2)] transition-all duration-300 hover:shadow-[0_2px_6px_rgba(77,170,26,0.4),0_10px_30px_rgba(77,170,26,0.25)] active:scale-[0.97]"
          >
            Book Consultation
            <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
          </Button>
          <Button
            size="lg"
            variant="glass-light"
            asChild
            className="transition-all duration-300 active:scale-[0.97]"
          >
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}