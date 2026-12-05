import { useRef } from 'react'
import {
  HeartIcon,
  GraduationCapIcon,
  ClipboardListIcon,
  CalendarClockIcon,
  MessageCircleIcon,
  UserCheckIcon,
} from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const ITEMS = [
  {
    icon: HeartIcon,
    title: 'Compassionate Professionals',
    body: 'Staff who treat residents like family — warm, respectful, and genuinely invested in the people they serve.',
  },
  {
    icon: GraduationCapIcon,
    title: 'Qualified Professionals',
    body: 'Every nurse, PSW, and support worker is credential-checked, interviewed, and reference-verified before ever setting foot on your floor.',
  },
  {
    icon: ClipboardListIcon,
    title: 'Acuity-Matched Placement',
    body: 'We match staff to your unit’s acuity, culture, and routines — not just to an open slot on the schedule.',
  },
  {
    icon: CalendarClockIcon,
    title: 'Staffing That Flexes With You',
    body: 'Single shifts, contract blocks, or permanent placement — request one professional or a full roster, on your timeline.',
  },
  {
    icon: MessageCircleIcon,
    title: 'Direct Communication',
    body: 'One named account contact, weekly check-ins, and fill confirmations before the shift starts — never a call centre.',
  },
  {
    icon: UserCheckIcon,
    title: 'Facility-First Approach',
    body: 'Your census, your standards, and your inspection calendar come first. We build rosters around how your facility actually runs.',
  },
]

export default function WhyChoose() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-card]', {
        immediateRender: false,
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%', once: true },
      })

      // Icons subtle scale-in
      gsap.from('[data-card-icon]', {
        immediateRender: false,
        scale: 0.8,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: rootRef.current, start: 'top 70%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="why-mediline" aria-labelledby="why-heading" className="bg-[#f0f6fb] py-28 lg:py-36">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Why Mediline"
          title={<>Why Facilities Choose Mediline</>}
          body="Six pillars that keep your floors covered, your files compliant, and your administrators sane."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <article
              key={item.title}
              data-card
              className="group relative overflow-hidden rounded-2xl border border-line bg-white p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-med-blue/20 hover:shadow-[0_8px_40px_rgba(0,104,181,0.1)] lg:p-8"
            >
              {/* Accent gradient line on hover */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 h-[3px] w-full scale-x-0 bg-[linear-gradient(90deg,#0068b5_0%,#6bcb2d_100%)] transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              <span data-card-icon className="flex size-12 items-center justify-center rounded-xl bg-[#eef5fb] transition-colors duration-300 group-hover:bg-med-blue">
                <item.icon className="size-6 text-med-blue transition-colors duration-300 group-hover:text-white" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-heading transition-colors duration-300 group-hover:text-med-blue-dark">{item.title}</h3>
              <p className="mt-2.5 max-w-[46ch] leading-relaxed text-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}