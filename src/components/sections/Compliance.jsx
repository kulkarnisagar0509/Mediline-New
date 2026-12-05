import { useRef } from 'react'
import {
  FileBadgeIcon,
  FingerprintIcon,
  SyringeIcon,
  BuildingIcon,
  QuoteIcon,
  BadgeCheckIcon,
} from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const CHECKS = [
  { icon: FileBadgeIcon, title: 'Certification Verification', body: 'Licences confirmed directly with the issuing college before placement.' },
  { icon: FingerprintIcon, title: 'Background Checks', body: 'Criminal record and vulnerable sector screening on file for every professional.' },
  { icon: SyringeIcon, title: 'Vaccination Verification', body: 'Immunization records and titres tracked, with expiry reminders built in.' },
  { icon: BuildingIcon, title: 'Employment Validation', body: 'Work history confirmed with previous employers, gaps accounted for.' },
  { icon: QuoteIcon, title: 'Professional References', body: 'Two clinical references checked and scored against your facility standards.' },
]

export default function Compliance() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      gsap.from('[data-check-row]', { immediateRender: false,
        x: -28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      })

      // Live verification panel: rows tick in sequence once, then the badge pulses.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '[data-verify-panel]', start: 'top 70%', once: true },
      })
      tl.from('[data-verify-panel]', { y: 30, opacity: 0, duration: 0.7, ease: EASE.out })
        .from(
          '[data-verify-row]',
          { opacity: 0.25, duration: 0.5, stagger: 0.28, ease: EASE.soft },
          '-=0.2',
        )
        .from(
          '[data-verify-badge]',
          { scale: 0.5, opacity: 0, duration: 0.5, ease: 'back.out(2)' },
          '-=0.2',
        )
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="compliance"
      aria-labelledby="compliance-heading"
      className="border-y border-line bg-soft-white py-24 lg:py-32"
    >
      <div className="mx-auto grid   grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-6">
          <SectionHeader
            title="Compliance you can hand to your inspector"
            body="Every Mediline professional arrives with a complete, current file. The five checks below are maintained continuously, not just at hiring."
          />

          <ul className="mt-10 space-y-6">
            {CHECKS.map((c) => (
              <li key={c.title} data-check-row className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white shadow-card">
                  <c.icon className="size-5 text-med-blue" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-[15px] font-semibold text-heading">{c.title}</span>
                  <span className="mt-0.5 block max-w-[52ch] text-[15px] leading-relaxed text-body">{c.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div
            data-verify-panel
            className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#d5e6f5] bg-[linear-gradient(150deg,#eaf5fc_0%,#ffffff_55%,#f4fbe9_100%)] p-7 shadow-lift lg:p-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] text-ink-muted uppercase">Credential file</p>
                <p className="mt-1 font-display text-lg font-semibold text-heading">M. Osei, RN</p>
              </div>
              <span
                data-verify-badge
                className="flex items-center gap-1.5 rounded-full bg-[#eaf7dd] px-3 py-1.5 text-xs font-bold text-med-green-dark"
              >
                <BadgeCheckIcon className="size-4" aria-hidden />
                Verified
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {[
                ['CNO registration', 'Active · General'],
                ['Police vulnerable sector check', 'Cleared 2026-01'],
                ['Immunization record', 'Complete'],
                ['Employment history', 'Validated · 2 employers'],
                ['References', '2 approved'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  data-verify-row
                  className="flex items-center justify-between rounded-xl border border-line/70 bg-white/85 px-4 py-3"
                >
                  <span className="text-sm font-medium text-heading">{label}</span>
                  <span className="text-xs font-semibold text-med-green-dark">{value}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-line/70 pt-4 text-xs leading-relaxed text-ink-muted">
              Sample credential file. Facility-level reporting available through your account manager.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}