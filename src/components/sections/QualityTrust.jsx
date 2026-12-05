import { useRef } from 'react'
import {
  UsersIcon,
  ShieldCheckIcon,
  AwardIcon,
  HeartIcon,
  ShieldAlertIcon,
  ActivityIcon,
} from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const TRUST_ITEMS = [
  { icon: UsersIcon, title: 'Experienced Care Teams', body: 'Seasoned professionals with deep expertise across nursing, personal support, and specialized care disciplines.' },
  { icon: ShieldCheckIcon, title: 'Background Checked Staff', body: 'Every professional completes criminal record and vulnerable sector screening before placement.' },
  { icon: AwardIcon, title: 'Professional Standards', body: 'Rigorous quality protocols, clinical oversight, and continuous training ensure the highest standard of care.' },
  { icon: HeartIcon, title: 'Consistent Assignments', body: 'Named, recurring professionals who learn your residents, your routines, and your standards — not a rotating cast of strangers.' },
  { icon: ShieldAlertIcon, title: 'Safety First Approach', body: 'Comprehensive risk assessments, fall prevention, and emergency protocols built into every placement.' },
  { icon: ActivityIcon, title: 'Ongoing Monitoring', body: 'Regular performance check-ins, fill-rate reporting, and proactive roster adjustments keep coverage effective and responsive.' },
]

export default function QualityTrust() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-trust-card]', {
        immediateRender: false,
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      })

      // Icon subtle scale entrance
      gsap.from('[data-trust-icon]', {
        immediateRender: false,
        scale: 0.75,
        duration: 0.5,
        stagger: 0.09,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: rootRef.current, start: 'top 68%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="quality" aria-labelledby="quality-heading" className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#003a6e_0%,#004b8d_45%,#0068b5_100%)] py-28 lg:py-36">
      {/* Ambient orbs */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute -top-24 right-[8%] size-96 rounded-full bg-med-green/15 blur-3xl" />
        <div className="absolute bottom-0 left-[4%] size-[28rem] rounded-full bg-med-blue-light/20 blur-3xl" />
      </div>

      <div className="relative mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Quality & Trust"
          title={<>Built On A Foundation Of Trust</>}
          body="Every aspect of our service is designed around safety, quality, and the confidence families deserve."
          onDark
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_ITEMS.map((item) => (
            <article
              key={item.title}
              data-trust-card
              className="glass-dark group overflow-hidden rounded-2xl p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_12px_48px_rgba(0,75,141,0.2)] lg:p-8"
            >
              <span data-trust-icon className="flex size-12 items-center justify-center rounded-xl bg-white/12 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105">
                <item.icon className="size-6 text-med-green-light transition-transform duration-300 group-hover:scale-110" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white transition-colors duration-300 group-hover:text-med-green-light">{item.title}</h3>
              <p className="mt-2.5 max-w-[46ch] leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white/80">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}