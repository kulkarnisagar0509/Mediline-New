import { useRef } from 'react'
import { ArrowRightIcon, ShieldCheckIcon, HeartIcon, ClockIcon } from 'lucide-react'
import HeroCanvas from '@/components/shared/HeroCanvas'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import useLeadStore from '@/store/useLeadStore'

export default function Hero() {
  const rootRef = useRef(null)
  const openForm = useLeadStore((s) => s.openForm)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const tl = gsap.timeline({ defaults: { ease: EASE.out } })
      tl.from('[data-hero="badge"]', { y: 20, opacity: 0, duration: 0.7, delay: 0.3 })
        .from('[data-hero="headline"] > span', { yPercent: 110, duration: 1.0, stagger: 0.14 }, '-=0.4')
        .from('[data-hero="sub"]', { y: 28, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('[data-hero="cta"] > a', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.45')
        .from('[data-hero="visual"]', { opacity: 0, scale: 0.95, y: 40, duration: 1.2, ease: EASE.out }, 0.4)
        .from('[data-hero="float"]', { opacity: 0, y: 30, duration: 0.8, stagger: 0.2 }, '-=0.7')

      // Floating trust cards: gentle bob
      gsap.to('[data-hero="float"]', {
        y: -10,
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.7, yoyo: true },
      })

      // Parallax: visual column drifts up gently
      gsap.to('[data-hero="visual"]', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: 1.2 },
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden bg-[linear-gradient(128deg,#003a6e_0%,#004b8d_38%,#0068b5_72%,#29a8e0_115%)] pt-28 pb-16 lg:pt-24 lg:pb-20"
    >
      <HeroCanvas />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/[0.07] to-transparent"
      />

      <div className="relative mx-auto grid w-full grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Copy column */}
        <div className="lg:col-span-7">
          <div data-hero="badge" className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <HeartIcon className="size-4 text-med-green-light" aria-hidden />
            <span className="text-sm font-semibold text-white/90">Canada-Wide Healthcare Staffing</span>
          </div>

          <h1
            className="font-display text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.08] font-bold tracking-tight text-white"
            data-hero="headline"
          >
            <span className="block">Healthcare Staffing</span>
            <span className="block">
              Built Around <span className="text-med-green-light">Your Facility's Needs</span>
            </span>
          </h1>

          <p data-hero="sub" className="mt-6 max-w-[54ch] text-lg leading-relaxed text-white/75 sm:text-xl">
            We help long-term care homes, retirement residences, and hospitals fill gaps in
            scheduling with vetted professionals — on a temporary, permanent, or contract basis,
            anywhere in Canada.
          </p>

          <div data-hero="cta" className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => openForm()}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-med-green px-7 text-[15px] font-semibold text-ink shadow-[0_1px_2px_rgba(77,170,26,0.3),0_6px_20px_rgba(77,170,26,0.2)] transition-all duration-200 hover:bg-[#5fbf23] active:translate-y-[1px]"
            >
              Request Staff
              <ArrowRightIcon className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => openForm()}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 hover:border-white/50 active:translate-y-[1px]"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Visual column */}
        <div data-hero="visual" className="relative lg:col-span-5">
          <div className="relative mx-auto  lg:ml-auto">
            {/* Main image card — overflow-visible so floating cards aren't clipped */}
            <div className="relative overflow-visible rounded-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,30,60,0.35)]">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/hero.jpg"
                  alt="A compassionate caregiver providing attentive home care support"
                  width="1920"
                  height="1440"
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,75,141,0.28)_0%,rgba(0,104,181,0.08)_50%,rgba(0,58,110,0.4)_100%)] mix-blend-multiply"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#002a50]/60 to-transparent"
                />
              </div>

              {/* Floating card 1 — hidden on mobile */}
              <div
                data-hero="float"
                className="glass-panel absolute -top-5 -left-4 hidden items-center gap-3 rounded-xl px-4.5 py-3.5 sm:flex sm:-left-10"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-[#eaf7dd] shadow-sm">
                  <ShieldCheckIcon className="size-5 text-med-green-dark" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-heading">Quality Assured</span>
                  <span className="block text-xs text-body">Licensed & Insured Care</span>
                </span>
              </div>

              {/* Floating card 2 — hidden on mobile */}
              <div
                data-hero="float"
                className="glass-panel absolute -right-3 -bottom-7 hidden items-center gap-3 rounded-xl px-4.5 py-3.5 sm:flex sm:-right-8"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-[#eaf3fb] shadow-sm">
                  <ClockIcon className="size-5 text-med-blue" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-heading">24/7 Availability</span>
                  <span className="block text-xs text-body">Around-the-clock support</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}