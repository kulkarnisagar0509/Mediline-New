import {
  HospitalIcon,
  HomeIcon,
  HeartPulseIcon,
  AccessibilityIcon,
  BuildingIcon,
  NetworkIcon,
} from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import { useRef } from 'react'

/**
 * Monogram client marks. Made-up facility names need made-up SVG marks, so
 * each client gets a distinct letterform tile rather than a text wordmark.
 */
const CLIENTS = [
  { name: 'St. Lawrence LTC', initial: 'S' },
  { name: 'Maple Grove Hospital', initial: 'M' },
  { name: 'Harbourview Retirement', initial: 'H' },
  { name: 'Northwell Rehabilitation', initial: 'N' },
  { name: 'CarePoint Ontario', initial: 'C' },
  { name: 'Prairie Health Alliance', initial: 'P' },
  { name: 'Evergreen Home Care', initial: 'E' },
  { name: 'Lakeside Recovery Centre', initial: 'L' },
]

const SECTORS = [
  { icon: BuildingIcon, label: 'Long-Term Care' },
  { icon: HospitalIcon, label: 'Hospitals' },
  { icon: HomeIcon, label: 'Retirement Homes' },
  { icon: AccessibilityIcon, label: 'Rehabilitation Centres' },
  { icon: NetworkIcon, label: 'Healthcare Agencies' },
  { icon: HeartPulseIcon, label: 'Home Care Providers' },
]

function ClientMark({ initial, name }) {
  return (
    <span className="flex shrink-0 items-center gap-2.5 px-7 text-[#8a97a8] transition-colors duration-200 hover:text-med-blue">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="shrink-0">
        <rect x="1" y="1" width="28" height="28" rx="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <text
          x="15"
          y="20"
          textAnchor="middle"
          fontFamily="Lexend Variable, sans-serif"
          fontSize="13"
          fontWeight="600"
          fill="currentColor"
        >
          {initial}
        </text>
      </svg>
      <span className="font-display text-[15px] font-medium whitespace-nowrap">{name}</span>
    </span>
  )
}

export default function TrustedAcross() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-sector]', { immediateRender: false,
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 78%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} aria-labelledby="trusted-heading" className="border-b border-line bg-white py-14 lg:py-16">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <h2 id="trusted-heading" className="text-center text-[15px] font-semibold text-ink-muted">
          Trusted by care providers across every province
        </h2>
      </div>

      {/* Single marquee instance on the page */}
      <div className="marquee-wrap marquee-mask mt-8 overflow-hidden" aria-hidden="true">
        <div className="marquee-track flex w-max items-center">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <ClientMark key={`${c.name}-${i}`} initial={c.initial} name={c.name} />
          ))}
        </div>
      </div>
      {/* Screen-reader equivalent of the marquee */}
      <ul className="sr-only">
        {CLIENTS.map((c) => (
          <li key={c.name}>{c.name} is a Mediline client</li>
        ))}
      </ul>

      <div className="mx-auto mt-12 grid   grid-cols-2 gap-x-4 gap-y-3 px-4 sm:px-6 md:grid-cols-3 xl:grid-cols-6 lg:px-10">
        {SECTORS.map((s) => (
          <div
            key={s.label}
            data-sector
            className="flex items-center gap-3 rounded-xl border border-line bg-soft-white px-4 py-3.5 transition-colors duration-200 hover:border-[#c8d8e6]"
          >
            <s.icon className="size-5 shrink-0 text-med-blue" aria-hidden />
            <span className="text-sm font-semibold text-heading">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}