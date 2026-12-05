import { useRef } from 'react'
import {
  MessageCircleIcon,
  ClipboardCheckIcon,
  FileTextIcon,
  UserSearchIcon,
  HeartHandshakeIcon,
} from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const STEPS = [
  {
    icon: MessageCircleIcon,
    title: 'Tell Us What You Need',
    body: 'Share the position, headcount, and timeline. A staffing coordinator responds within one business hour with real availability.',
  },
  {
    icon: ClipboardCheckIcon,
    title: 'We Match From Vetted Pools',
    body: 'We search our deep roster and college networks for professionals who fit your acuity, culture, and schedule.',
  },
  {
    icon: FileTextIcon,
    title: 'Documents Before Day One',
    body: 'Certifications, immunization records, and clearances are submitted to you before your new staff member ever arrives.',
  },
  {
    icon: UserSearchIcon,
    title: 'Onboarding & Placement',
    body: 'Your professionals arrive oriented, credential-checked, and ready for shift one — no hand-holding required.',
  },
  {
    icon: HeartHandshakeIcon,
    title: 'Weekly Check-Ins',
    body: 'We monitor fit and performance, act on your feedback, and adjust the roster as your census and acuity change.',
  },
]

export default function HowItWorks() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Progress rail animation
      gsap.fromTo(
        '[data-rail-fill]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: '[data-rail]',
            start: 'top 70%',
            end: 'bottom 55%',
            scrub: 1.5,
          },
        },
      )

      gsap.from('[data-step]', {
        immediateRender: false,
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      })

      // Icons scale-in
      gsap.from('[data-step-icon]', {
        immediateRender: false,
        scale: 0.7,
        duration: 0.5,
        stagger: 0.12,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: rootRef.current, start: 'top 68%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="how-it-works" aria-labelledby="process-heading" className="bg-white py-28 lg:py-36">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="How It Works"
          title={<>From Request To Reliable Coverage</>}
          body="A clear, fast process built for facility realities — urgent fills handled the same way as planned contracts."
        />

        <div className="relative mt-18" data-rail>
          {/* Desktop rail */}
          <div aria-hidden="true" className="absolute top-[26px] right-[10%] left-[10%] hidden h-0.5 bg-line lg:block">
            <div
              data-rail-fill
              className="h-full w-full bg-[linear-gradient(90deg,#0068b5_0%,#6bcb2d_100%)] origin-left scale-x-0"
            />
          </div>

          {/* Mobile rail */}
          <div aria-hidden="true" className="absolute top-4 bottom-4 left-[27px] w-0.5 bg-line lg:hidden">
            <div
              data-rail-fill
              className="h-full w-full bg-[linear-gradient(180deg,#0068b5_0%,#6bcb2d_100%)] origin-top scale-y-0"
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, i) => (
              <li key={step.title} data-step className="flex items-start gap-5 lg:flex-col lg:items-center lg:text-center group">
                <span
                  data-step-icon
                  className={`relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border-2 bg-white shadow-card transition-all duration-500 ease-out group-hover:scale-110 group-hover:shadow-lift ${
                    i === 4 ? 'border-med-green/40 group-hover:border-med-green/70' : 'border-line group-hover:border-med-blue/40'
                  }`}
                >
                  <step.icon className={`size-6 transition-colors duration-300 ${i === 4 ? 'text-med-green-dark' : 'text-med-blue group-hover:text-med-blue-dark'}`} aria-hidden />
                </span>
                <div className="lg:mt-6">
                  <p className="font-display text-[11px] font-bold tracking-[0.2em] text-med-green-dark">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-heading transition-colors duration-300 group-hover:text-med-blue">{step.title}</h3>
                  <p className="mt-2.5 max-w-[34ch] text-[15px] leading-relaxed text-body lg:mx-auto">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}