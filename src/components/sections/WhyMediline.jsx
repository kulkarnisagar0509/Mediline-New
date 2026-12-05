import { useRef } from 'react'
import {
  UserRoundCheckIcon,
  ZapIcon,
  FileCheckIcon,
  MapPinnedIcon,
  UserRoundCogIcon,
  HandshakeIcon,
} from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const FEATURES = [
  {
    icon: UserRoundCheckIcon,
    title: 'Qualified Professionals',
    body: 'Every nurse, PSW and support worker is credential-checked, interviewed and reference-verified before joining our roster.',
    span: 'lg:col-span-5',
    tone: 'featured',
  },
  {
    icon: ZapIcon,
    title: 'Rapid Staffing Support',
    body: 'Open shifts matched with available, vetted staff, often within hours of your request.',
    span: 'lg:col-span-4',
    tone: 'plain',
  },
  {
    icon: FileCheckIcon,
    title: 'Compliance Verified',
    body: 'Licences, immunizations and clearances tracked continuously, not just at hire.',
    span: 'lg:col-span-3',
    tone: 'green',
  },
  {
    icon: MapPinnedIcon,
    title: 'Nationwide Coverage',
    body: 'Coast-to-coast-to-coast reach with regionally based recruiters.',
    span: 'lg:col-span-3',
    tone: 'plain',
  },
  {
    icon: UserRoundCogIcon,
    title: 'Dedicated Account Managers',
    body: 'A named partner who knows your facility, your floor and your standards.',
    span: 'lg:col-span-4',
    tone: 'plain',
  },
  {
    icon: HandshakeIcon,
    title: 'Long-Term Partnerships',
    body: 'We build rosters around your census and acuity, so coverage stays stable as your facility grows.',
    span: 'lg:col-span-5',
    tone: 'blue',
  },
]

const TONES = {
  featured:
    'bg-[linear-gradient(135deg,#004b8d_0%,#0068b5_65%,#29a8e0_130%)] border-transparent text-white',
  green: 'bg-[#f2fbe6] border-[#dcf3c8]',
  blue: 'bg-[#eef5fb] border-[#d5e6f5]',
  plain: 'bg-white border-line',
}

export default function WhyMediline() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-card]', { immediateRender: false,
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="why-mediline" aria-labelledby="why-heading" className="bg-soft-white py-24 lg:py-32">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Why Mediline"
          title={
            <>
              Staffing built around the way
              <br className="hidden sm:block" /> care facilities actually work
            </>
          }
          body="Six commitments that keep your floors covered, your compliance files clean and your residents cared for."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {FEATURES.map((f, i) => {
            const featured = f.tone === 'featured'
            return (
              <article
                key={f.title}
                data-card
                className={`group relative overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift lg:p-8 ${TONES[f.tone]} ${f.span} ${
                  i >= 2 ? 'sm:col-span-1 lg:col-span-auto' : ''
                }`}
              >
                <f.icon
                  className={`size-7 transition-transform duration-300 group-hover:scale-110 ${
                    featured ? 'text-med-green-light' : f.tone === 'green' ? 'text-med-green-dark' : 'text-med-blue'
                  }`}
                  aria-hidden
                />
                <h3
                  className={`mt-5 font-display text-xl font-semibold ${featured ? 'text-white' : 'text-heading'}`}
                >
                  {f.title}
                </h3>
                <p className={`mt-2.5 max-w-[46ch] leading-relaxed ${featured ? 'text-white/72' : 'text-body'}`}>
                  {f.body}
                </p>
                {featured && (
                  <div
                    aria-hidden="true"
                    className="absolute -right-16 -bottom-16 size-48 rounded-full bg-white/8 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  />
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}