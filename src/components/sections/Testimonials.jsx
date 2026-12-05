import { useRef, useState, useCallback } from 'react'
import { StarIcon, ChevronLeftIcon, ChevronRightIcon, QuoteIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const TESTIMONIALS = [
  {
    quote: 'Mediline has covered every statutory holiday shift for us for two years running. Their fill rate is the best of any agency we work with — and their staff arrive knowing our residents by name.',
    name: 'Director of Care',
    role: 'Long-Term Care Home',
    rating: 5,
  },
  {
    quote: 'Six calls in sick on a winter Monday. Mediline had four vetted PSWs at our door before 7 a.m. I have never seen an agency move that fast.',
    name: 'Administrator',
    role: 'Retirement Residence',
    rating: 5,
  },
  {
    quote: 'Their credential files are the cleanest we receive — registration, immunizations, screenings, all current. Ministry survey week was the calmest we have had in years.',
    name: 'Director of Operations',
    role: 'LTC Provider Group',
    rating: 5,
  },
  {
    quote: 'Our account manager knows our floors better than some of our own supervisors. Weekly check-ins catch issues before they ever reach the family council.',
    name: 'Executive Director',
    role: 'Retirement Community',
    rating: 5,
  },
  {
    quote: 'RNs, dietary aides, 1-to-1 support — one call covers everything. Working with a single accountable vendor instead of five agencies has simplified our entire scheduling operation.',
    name: 'Facility Manager',
    role: 'Regional Hospital',
    rating: 5,
  },
]

export default function Testimonials() {
  const rootRef = useRef(null)
  const cardRef = useRef(null)
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-testimonial]', {
        immediateRender: false,
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%', once: true },
      })
    },
    { scope: rootRef },
  )

  const goTo = useCallback((index) => {
    if (animating) return
    setAnimating(true)
    // Fade out then fade in
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.25,
        ease: EASE.soft,
        onComplete: () => {
          setActive(index)
          gsap.fromTo(
            cardRef.current,
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.4, ease: EASE.out, onComplete: () => setAnimating(false) },
          )
        },
      })
    } else {
      setActive(index)
      setAnimating(false)
    }
  }, [animating])

  const prev = () => goTo(active === 0 ? TESTIMONIALS.length - 1 : active - 1)
  const next = () => goTo(active === TESTIMONIALS.length - 1 ? 0 : active + 1)

  const t = TESTIMONIALS[active]

  return (
    <section ref={rootRef} id="testimonials" aria-labelledby="testimonials-heading" className="bg-[#f0f6fb] py-28 lg:py-36">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Testimonials"
          title={<>What Facility Leaders Say</>}
          body="Feedback from the directors of care, administrators, and operators who trust Mediline with their schedules."
        />

        <div data-testimonial className="mt-16 relative">
          {/* Glass card */}
          <div
            ref={cardRef}
            className="glass-panel overflow-hidden rounded-2xl p-8 sm:p-10 lg:p-14 transition-shadow duration-500 hover:shadow-[0_12px_48px_rgba(0,104,181,0.1)]"
          >
            <div className="mx-auto max-w-3xl text-center">
              {/* Quote icon */}
              <QuoteIcon className="mx-auto size-10 text-med-blue/15" aria-hidden />

              {/* Stars */}
              <div className="mt-5 flex items-center justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <StarIcon key={i} className="size-5 fill-[#f5c542] text-[#f5c542]" aria-hidden />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mt-6 font-display text-[clamp(1.1rem,2.2vw,1.5rem)] leading-relaxed font-medium text-heading">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="mt-8">
                <p className="font-display text-base font-semibold text-heading">{t.name}</p>
                <p className="mt-1 text-sm text-body">{t.role}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              disabled={animating}
              aria-label="Previous testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-line bg-white shadow-card transition-all duration-300 hover:border-med-blue hover:text-med-blue hover:shadow-lift active:scale-95 disabled:opacity-50"
            >
              <ChevronLeftIcon className="size-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  disabled={animating}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-400 ${
                    i === active ? 'w-7 bg-med-blue' : 'w-2 bg-line hover:bg-[#c8d8e6]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              disabled={animating}
              aria-label="Next testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-line bg-white shadow-card transition-all duration-300 hover:border-med-blue hover:text-med-blue hover:shadow-lift active:scale-95 disabled:opacity-50"
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}