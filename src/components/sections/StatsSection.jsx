import { useRef } from 'react'
import { Building2Icon, UsersRoundIcon, CalendarCheckIcon, ThumbsUpIcon, HeadsetIcon } from 'lucide-react'
import Counter from '@/components/shared/Counter'
import { gsap, useGSAP, EASE } from '@/lib/gsap'

const STATS = [
  { icon: Building2Icon, value: 500, suffix: '+', label: 'Facilities Supported', highlight: false },
  { icon: UsersRoundIcon, value: 8000, suffix: '+', label: 'Healthcare Professionals', highlight: false },
  { icon: CalendarCheckIcon, value: 300000, suffix: '+', label: 'Shifts Filled', highlight: false },
  { icon: ThumbsUpIcon, value: 98, suffix: '%', label: 'Client Satisfaction', highlight: true },
  { icon: HeadsetIcon, value: 24, suffix: '/7', label: 'Support Coverage', highlight: false },
]

export default function StatsSection() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-stat-card]', { immediateRender: false,
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      })
      gsap.to('[data-stat-orb]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="stats"
      aria-label="Mediline by the numbers"
      className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#003a6e_0%,#004b8d_45%,#0068b5_100%)] py-24 lg:py-28"
    >
      {/* Soft ambient orbs, gently parallaxed with scroll */}
      <div aria-hidden="true" className="absolute inset-0" data-stat-orb>
        <div className="absolute -top-24 right-[8%] size-96 rounded-full bg-med-green/15 blur-3xl" />
        <div className="absolute bottom-0 left-[4%] size-[28rem] rounded-full bg-med-blue-light/20 blur-3xl" />
      </div>

      <div className="relative mx-auto   px-4 sm:px-6 lg:px-10">
        <h2 className="max-w-xl font-display text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight font-semibold text-white">
          A staffing record measured in shifts, not promises
        </h2>

        <div className="mt-14 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {STATS.map((s) => (
            <article
              key={s.label}
              data-stat-card
              className={`glass-dark group w-full rounded-2xl p-5 text-center transition-transform duration-300 hover:-translate-y-1.5 lg:p-6 ${s.highlight ? 'ring-1 ring-med-green-light/30' : ''}`}
            >
              <span className={`inline-flex size-10 items-center justify-center rounded-xl ${s.highlight ? 'bg-med-green-light/15' : 'bg-white/10'}`}>
                <s.icon
                  className={`size-5 ${s.highlight ? 'text-med-green-light' : 'text-white/70'} transition-transform duration-300 group-hover:scale-110`}
                  aria-hidden
                />
              </span>
              <p
                className={`mt-3 font-display text-3xl font-bold tracking-tight lg:text-[2.2rem] ${
                  s.highlight ? 'text-med-green-light' : 'text-white'
                }`}
              >
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-sm font-medium text-white/70">{s.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}