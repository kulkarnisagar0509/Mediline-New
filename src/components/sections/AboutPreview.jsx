import { useRef } from 'react'
import { TargetIcon, EyeIcon, SparklesIcon, HeartIcon, ShieldCheckIcon, UsersIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'

const CARDS = [
  {
    icon: TargetIcon,
    title: 'Our Mission',
    body: 'To keep Canadian care facilities fully staffed with qualified, compassionate professionals — so no shift goes unfilled and every resident receives consistent, dignified care.',
    tone: 'blue',
  },
  {
    icon: EyeIcon,
    title: 'Our Vision',
    body: 'A healthcare system where no care home loses sleep over tomorrow’s schedule — where reliable staffing is a solved problem, not a daily scramble.',
    tone: 'green',
  },
  {
    icon: SparklesIcon,
    title: 'Our Values',
    body: 'Reliability, integrity, and genuine care guide everything we do. We treat your facility like our own and your residents like family.',
    tone: 'featured',
  },
]

const TRUSTS = [
  { icon: HeartIcon, text: 'Vetted, ready-to-work professionals' },
  { icon: ShieldCheckIcon, text: 'Compliance you can hand to inspectors' },
  { icon: UsersIcon, text: 'Nationwide recruiter network' },
]

const TONES = {
  featured:
    'bg-[linear-gradient(135deg,#004b8d_0%,#0068b5_65%,#29a8e0_130%)] border-transparent text-white',
  green: 'bg-[#f2fbe6] border-[#dcf3c8] hover:border-[#b8d89a]',
  blue: 'bg-[#eef5fb] border-[#d5e6f5] hover:border-med-blue/30',
}

const ICON_TONES = {
  featured: 'bg-white/15',
  green: 'bg-white shadow-card',
  blue: 'bg-white shadow-card',
}

const ICON_COLORS = {
  featured: 'text-med-green-light',
  green: 'text-med-green-dark',
  blue: 'text-med-blue',
}

export default function AboutPreview() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      gsap.from('[data-about-text] > *', {
        immediateRender: false,
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%', once: true },
      })

      gsap.from('[data-card]', {
        immediateRender: false,
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 70%', once: true },
      })

      gsap.from('[data-card-icon]', {
        immediateRender: false,
        scale: 0.85,
        duration: 0.5,
        stagger: 0.12,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: rootRef.current, start: 'top 68%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="about" aria-labelledby="about-heading" className="bg-[#f0f6fb] py-28 lg:py-36">
      <div className="mx-auto grid   grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: copy column */}
        <div data-about-text className="lg:col-span-5">
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-med-blue">
            About Mediline
          </p>
          <h2
            id="about-heading"
            className="font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.1] tracking-tight text-heading"
          >
            Dedicated To Keeping Your Floors Covered
          </h2>
          <p className="mt-6 text-[18px] leading-relaxed text-body">
            A trusted healthcare staffing partner focused on long-term care, retirement, and
            hospital settings — delivering professionals who arrive ready to work.
          </p>

          <ul className="mt-8 space-y-4">
            {TRUSTS.map((t) => (
              <li key={t.text} className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-med-blue/10">
                  <t.icon className="size-4.5 text-med-blue" aria-hidden />
                </span>
                <span className="text-base font-medium text-heading">{t.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: stacked cards */}
        <div className="lg:col-span-7">
          <div className="flex flex-col gap-5">
            {CARDS.map((card) => {
              const featured = card.tone === 'featured'
              return (
                <article
                  key={card.title}
                  data-card
                  className={`group relative overflow-hidden rounded-2xl border p-7 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-lift lg:p-8 ${TONES[card.tone]}`}
                >
                  <div className="flex items-start gap-5">
                    <span data-card-icon className={`flex size-13 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${ICON_TONES[card.tone]}`}>
                      <card.icon className={`size-6 ${ICON_COLORS[card.tone]}`} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className={`font-display text-lg font-semibold ${featured ? 'text-white' : 'text-heading'}`}>
                        {card.title}
                      </h3>
                      <p className={`mt-2 leading-relaxed ${featured ? 'text-white/75' : 'text-body'}`}>
                        {card.body}
                      </p>
                    </div>
                  </div>
                  {featured && (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute -right-16 -bottom-16 size-48 rounded-full bg-white/8 blur-2xl transition-transform duration-700 group-hover:scale-125"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -left-8 -top-8 size-32 rounded-full bg-med-green/10 blur-2xl transition-transform duration-700 group-hover:scale-110"
                      />
                    </>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}