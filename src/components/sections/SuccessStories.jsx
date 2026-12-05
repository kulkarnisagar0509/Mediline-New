import { useRef } from 'react'
import { AlertCircleIcon, LightbulbIcon, TrendingUpIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const CASES = [
  {
    facility: 'Harbourview Retirement Residence',
    type: 'Retirement home · 142 suites',
    seed: 'mediline-case-retirement',
    challenge:
      'A winter illness wave left three nursing shifts uncovered per week for six straight weeks.',
    solution:
      'Six RPNs from our London roster were matched, verified and oriented within 72 hours, with two held on standby.',
    outcome: 'Zero uncovered shifts across the remainder of the season.',
    stat: { value: '0', label: 'uncovered shifts after week one' },
  },
  {
    facility: 'Maple Grove Hospital',
    type: 'Community hospital · Surgical unit',
    seed: 'mediline-case-hospital',
    challenge:
      'A surgical ward expansion outpaced internal recruitment, with 11 RN vacancies and agency spend climbing.',
    solution:
      'A blended roster: eight contract RNs plus a dedicated account manager reviewing acuity weekly with the unit lead.',
    outcome: 'Agency spend reduced while the permanent hiring pipeline caught up.',
    stat: { value: '31%', label: 'reduction in premium agency spend' },
  },
  {
    facility: 'Prairie Health Alliance',
    type: 'Home care provider · Rural network',
    seed: 'mediline-case-homecare',
    challenge:
      'Rural clients were declining service because PSW travel distances made consistent coverage impossible.',
    solution:
      'Locally recruited PSWs in four hub towns, scheduled on circular routes with a shared float team between hubs.',
    outcome: 'Service acceptance in covered regions returned to full intake.',
    stat: { value: '100%', label: 'of referred clients now serviced' },
  },
]

export default function SuccessStories() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-case]', { immediateRender: false,
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="success-stories"
      aria-labelledby="stories-heading"
      className="border-y border-line bg-soft-white py-24 lg:py-32"
    >
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          title="Real facilities, real outcomes"
          body="Three partnerships that show what a staffing partner who plans ahead can do."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CASES.map((c) => (
            <article
              key={c.facility}
              data-case
              className="group overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="relative">
                {/* TODO: replace with real facility photography, 1200x640 */}
                <img
                  src={`https://picsum.photos/seed/${c.seed}/1200/640`}
                  alt={`${c.facility}`}
                  width="1200"
                  height="640"
                  loading="lazy"
                  className="aspect-[15/8] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,75,141,0.3)_0%,rgba(0,104,181,0.08)_70%)] mix-blend-multiply"
                />
              </div>

              <div className="p-6 lg:p-7">
                <p className="text-xs font-semibold tracking-wide text-ink-muted">{c.type}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-heading">{c.facility}</h3>

                <dl className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <dt className="flex w-16 shrink-0 items-start gap-1.5 pt-0.5 text-[11px] font-bold tracking-wider text-[#b0483c] uppercase">
                      <AlertCircleIcon className="size-3.5 shrink-0" aria-hidden />
                      Issue
                    </dt>
                    <dd className="text-sm leading-relaxed text-body">{c.challenge}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="flex w-16 shrink-0 items-start gap-1.5 pt-0.5 text-[11px] font-bold tracking-wider text-med-blue uppercase">
                      <LightbulbIcon className="size-3.5 shrink-0" aria-hidden />
                      Action
                    </dt>
                    <dd className="text-sm leading-relaxed text-body">{c.solution}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="flex w-16 shrink-0 items-start gap-1.5 pt-0.5 text-[11px] font-bold tracking-wider text-med-green-dark uppercase">
                      <TrendingUpIcon className="size-3.5 shrink-0" aria-hidden />
                      Result
                    </dt>
                    <dd className="text-sm leading-relaxed text-body">{c.outcome}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-baseline gap-2 border-t border-line pt-5">
                  <span className="font-display text-3xl font-bold text-med-green-dark">{c.stat.value}</span>
                  <span className="text-[13px] font-medium text-body">{c.stat.label}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}