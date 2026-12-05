import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRightIcon, HomeIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'

/**
 * Reusable inner-page hero with healthcare-themed decorative shapes.
 * `variant` controls which design appears on the right:
 *   "about"    — interconnected circles (community), team dots, wave
 *   "services" — medical crosses, stethoscope rings, pulse line
 *   "detail"   — single cross, heartbeat, shield with check
 *   "contact"  — speech-bubble shapes, signal arcs, connecting line
 */

/* ── About: community rings, team dots, wave ── */
function ShapesAbout() {
  return (
    <div aria-hidden="true" className="relative h-[380px] w-full">
      {/* Interconnected rings — community / team */}
      <div data-hc="ring" className="absolute top-4 right-8 size-44 rounded-full border-[3px] border-white/20" />
      <div data-hc="ring" className="absolute top-20 right-28 size-28 rounded-full border-2 border-med-green-light/40" />
      <div data-hc="ring" className="absolute top-2 right-36 size-20 rounded-full border-2 border-med-blue-light/30" />
      {/* Overlapping circle — connection */}
      <div data-hc="ring" className="absolute bottom-24 right-40 size-16 rounded-full border-2 border-white/15" />

      {/* Team dots — people */}
      <div data-hc="dot" className="absolute top-12 left-6 size-5 rounded-full bg-med-green-light/60" />
      <div data-hc="dot" className="absolute top-28 left-2 size-3.5 rounded-full bg-white/40" />
      <div data-hc="dot" className="absolute bottom-28 left-10 size-4 rounded-full bg-med-blue-light/60" />
      <div data-hc="dot" className="absolute bottom-12 left-0 size-3 rounded-full bg-white/30" />

      {/* Heart pulse — care */}
      <svg data-hc="pulse" className="absolute top-48 left-0 w-full" viewBox="0 0 240 45" fill="none" preserveAspectRatio="none">
        <path d="M0 25 L40 25 L50 25 L56 6 L62 44 L68 15 L74 25 L90 25 L240 25" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Organic wave — continuity */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 260 40" fill="none" preserveAspectRatio="none">
        <path d="M0 30 Q30 10 65 25 T130 20 T195 28 T260 18" stroke="rgba(107,203,45,0.15)" strokeWidth="2" fill="none" />
      </svg>
    </div>
  )
}

/* ── Services: medical crosses, stethoscope rings, double pulse ── */
function ShapesServices() {
  return (
    <div aria-hidden="true" className="relative h-[380px] w-full">
      {/* Stethoscope rings */}
      <div data-hc="ring" className="absolute top-0 right-4 size-48 rounded-full border-[3px] border-white/20" />
      <div data-hc="ring" className="absolute top-16 right-28 size-24 rounded-full border-2 border-med-green-light/35" />
      <div data-hc="ring" className="absolute bottom-16 right-8 size-14 rounded-full border-2 border-white/15" />

      {/* Medical crosses */}
      <div data-hc="cross" className="absolute top-4 left-8">
        <div className="relative size-14">
          <div className="absolute left-1/2 top-0 h-full w-4 -translate-x-1/2 rounded-sm bg-white/25" />
          <div className="absolute left-0 top-1/2 h-4 w-full -translate-y-1/2 rounded-sm bg-white/25" />
        </div>
      </div>
      <div data-hc="cross" className="absolute bottom-20 left-0">
        <div className="relative size-9">
          <div className="absolute left-1/2 top-0 h-full w-2.5 -translate-x-1/2 rounded-sm bg-med-green-light/40" />
          <div className="absolute left-0 top-1/2 h-2.5 w-full -translate-y-1/2 rounded-sm bg-med-green-light/40" />
        </div>
      </div>
      <div data-hc="cross" className="absolute top-28 left-24">
        <div className="relative size-7">
          <div className="absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 rounded-sm bg-med-blue-light/30" />
          <div className="absolute left-0 top-1/2 h-2 w-full -translate-y-1/2 rounded-sm bg-med-blue-light/30" />
        </div>
      </div>

      {/* ECG pulse — primary */}
      <svg data-hc="pulse" className="absolute top-44 left-0 w-full" viewBox="0 0 240 50" fill="none" preserveAspectRatio="none">
        <path d="M0 28 L40 28 L52 28 L58 8 L64 48 L70 16 L76 28 L88 28 L240 28" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* ECG pulse — green accent */}
      <svg data-hc="pulse" className="absolute bottom-28 left-8 w-3/4" viewBox="0 0 180 40" fill="none" preserveAspectRatio="none">
        <path d="M0 20 L30 20 L38 20 L42 6 L46 34 L50 12 L54 20 L66 20 L180 20" stroke="rgba(107,203,45,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Accent dots */}
      <div data-hc="dot" className="absolute top-14 right-16 size-4 rounded-full bg-med-green-light/50" />
      <div data-hc="dot" className="absolute bottom-12 left-4 size-3 rounded-full bg-white/35" />
    </div>
  )
}

/* ── Service Detail: single bold cross, heartbeat, shield ── */
function ShapesDetail() {
  return (
    <div aria-hidden="true" className="relative h-[380px] w-full">
      {/* Bold single cross — focus on one service */}
      <div data-hc="cross" className="absolute top-4 right-16">
        <div className="relative size-20">
          <div className="absolute left-1/2 top-0 h-full w-6 -translate-x-1/2 rounded-md bg-white/20" />
          <div className="absolute left-0 top-1/2 h-6 w-full -translate-y-1/2 rounded-md bg-white/20" />
        </div>
      </div>

      {/* Thin rings */}
      <div data-hc="ring" className="absolute top-0 right-0 size-52 rounded-full border-[3px] border-white/15" />
      <div data-hc="ring" className="absolute bottom-20 right-20 size-16 rounded-full border-2 border-med-green-light/35" />

      {/* Heartbeat line — steady and clear */}
      <svg data-hc="pulse" className="absolute top-36 left-0 w-full" viewBox="0 0 240 50" fill="none" preserveAspectRatio="none">
        <path d="M0 28 L60 28 L68 28 L74 10 L80 46 L86 18 L92 28 L108 28 L240 28" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Shield with checkmark */}
      <div data-hc="shield" className="absolute bottom-8 left-4">
        <svg width="52" height="60" viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 2L4 10V24C4 36.8 12 48.4 22 50C32 48.4 40 36.8 40 24V10L22 2Z" stroke="rgba(255,255,255,0.25)" strokeWidth="2" fill="rgba(0,104,181,0.15)" />
          <path d="M16 26L20 30L28 22" stroke="rgba(107,203,45,0.6)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Accent dots */}
      <div data-hc="dot" className="absolute top-24 left-4 size-4 rounded-full bg-med-green-light/55" />
      <div data-hc="dot" className="absolute bottom-28 right-8 size-3 rounded-full bg-white/30" />
      <div data-hc="dot" className="absolute top-8 left-20 size-2.5 rounded-full bg-med-blue-light/60" />

      {/* Wave — recovery curve */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 260 40" fill="none" preserveAspectRatio="none">
        <path d="M0 32 Q40 12 80 26 T160 22 T240 30 T260 24" stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none" />
      </svg>
    </div>
  )
}

/* ── Contact: speech bubbles, signal arcs, connecting line ── */
function ShapesContact() {
  return (
    <div aria-hidden="true" className="relative h-[380px] w-full">
      {/* Signal arcs — communication waves */}
      <div data-hc="ring" className="absolute top-0 right-12 size-48 rounded-full border-[3px] border-white/15" />
      <div data-hc="ring" className="absolute top-0 right-12 size-36 rounded-full border-2 border-med-green-light/25 -m-6" />
      <div data-hc="ring" className="absolute top-0 right-12 size-24 rounded-full border-2 border-white/10 -m-12" />

      {/* Speech bubble — large */}
      <div data-hc="cross" className="absolute top-24 left-4">
        <svg width="72" height="56" viewBox="0 0 72 56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="68" height="40" rx="12" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="rgba(255,255,255,0.06)" />
          <path d="M18 42L14 54L28 42" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="rgba(255,255,255,0.06)" />
          {/* Dots inside bubble */}
          <circle cx="26" cy="22" r="3" fill="rgba(255,255,255,0.25)" />
          <circle cx="36" cy="22" r="3" fill="rgba(107,203,45,0.4)" />
          <circle cx="46" cy="22" r="3" fill="rgba(255,255,255,0.25)" />
        </svg>
      </div>

      {/* Small speech bubble */}
      <div data-hc="cross" className="absolute bottom-16 left-0">
        <svg width="48" height="40" viewBox="0 0 48 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="44" height="28" rx="10" stroke="rgba(107,203,45,0.3)" strokeWidth="1.5" fill="rgba(107,203,45,0.08)" />
          <path d="M12 30L10 38L20 30" stroke="rgba(107,203,45,0.3)" strokeWidth="1.5" fill="rgba(107,203,45,0.08)" />
          <circle cx="20" cy="16" r="2.5" fill="rgba(107,203,45,0.35)" />
          <circle cx="28" cy="16" r="2.5" fill="rgba(107,203,45,0.35)" />
        </svg>
      </div>

      {/* Connecting line — reaching out */}
      <svg data-hc="pulse" className="absolute top-48 left-0 w-full" viewBox="0 0 240 40" fill="none" preserveAspectRatio="none">
        <path d="M0 20 Q60 6 120 20 T240 20" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>

      {/* Shield — secure communication */}
      <div data-hc="shield" className="absolute bottom-6 right-16">
        <svg width="40" height="48" viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 2L4 10V24C4 36.8 12 48.4 22 50C32 48.4 40 36.8 40 24V10L22 2Z" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="rgba(0,104,181,0.12)" />
          <path d="M16 26L20 30L28 22" stroke="rgba(107,203,45,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Accent dots */}
      <div data-hc="dot" className="absolute top-14 right-8 size-4 rounded-full bg-med-green-light/55" />
      <div data-hc="dot" className="absolute top-36 left-20 size-3 rounded-full bg-white/30" />
      <div data-hc="dot" className="absolute bottom-32 right-0 size-2.5 rounded-full bg-med-blue-light/60" />

      {/* Wave — conversation flow */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 260 40" fill="none" preserveAspectRatio="none">
        <path d="M0 28 Q30 14 65 24 T130 20 T195 26 T260 18" stroke="rgba(107,203,45,0.12)" strokeWidth="2" fill="none" />
      </svg>
    </div>
  )
}

const SHAPES_MAP = {
  about: ShapesAbout,
  services: ShapesServices,
  detail: ShapesDetail,
  contact: ShapesContact,
}

export default function PageHero({ eyebrow, title, lede, children, variant = 'about', breadcrumbs = [] }) {
  const rootRef = useRef(null)
  const ShapesComponent = SHAPES_MAP[variant] || ShapesAbout

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      const tl = gsap.timeline({ defaults: { ease: EASE.out } })
      tl.fromTo('[data-page-hero="eyebrow"]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.15, immediateRender: false })
        .fromTo('[data-page-hero="title"]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, immediateRender: false }, '-=0.25')
        .fromTo('[data-page-hero="lede"]', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, immediateRender: false }, '-=0.4')
      if (breadcrumbs.length) {
        tl.fromTo('[data-page-hero="breadcrumbs"]', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, immediateRender: false }, '-=0.3')
      }
      tl.fromTo('[data-page-hero="actions"] > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, immediateRender: false }, '-=0.35')
        .fromTo('[data-hc="ring"]', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, stagger: 0.15, immediateRender: false }, 0.3)
        .fromTo('[data-hc="cross"]', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.12, immediateRender: false }, 0.5)
        .fromTo('[data-hc="dot"]', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.08, immediateRender: false }, 0.55)
        .fromTo('[data-hc="pulse"]', { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 1.2, stagger: 0.2, immediateRender: false }, 0.4)
        .fromTo('[data-hc="shield"]', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, immediateRender: false }, 0.7)

      // Gentle float for rings
      gsap.to('[data-hc="ring"]', {
        y: -14,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: { each: 1.2, yoyo: true },
      })
      // Gentle drift for crosses / speech bubbles
      gsap.to('[data-hc="cross"]', {
        y: -10,
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.8, yoyo: true },
      })
      // Pulse for dots
      gsap.to('[data-hc="dot"]', {
        scale: 1.3,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.6, yoyo: true },
      })
      // Sway for shield
      gsap.to('[data-hc="shield"]', {
        y: -8,
        rotate: -3,
        duration: 5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      className="relative isolate flex min-h-[52dvh] items-center overflow-hidden bg-[linear-gradient(128deg,#003a6e_0%,#004b8d_38%,#0068b5_72%,#29a8e0_115%)] pt-28 pb-16 lg:pt-32 lg:pb-20"
      aria-labelledby="page-hero-heading"
    >
      {/* Ambient orbs */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 right-[10%] size-[26rem] rounded-full bg-med-green/15 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-[4%] size-[24rem] rounded-full bg-med-blue-light/20 blur-3xl" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/[0.07] to-transparent"
        />
      </div>

      <div className="relative mx-auto grid w-full   grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Text column */}
        <div className="lg:col-span-7">
          {eyebrow && (
            <p
              data-page-hero="eyebrow"
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm"
            >
              {eyebrow}
            </p>
          )}

          <h1
            id="page-hero-heading"
            data-page-hero="title"
            className="font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold leading-[1.08] tracking-tight text-white"
          >
            {title}
          </h1>

          {lede && (
            <p data-page-hero="lede" className="mt-6 max-w-[58ch] text-lg leading-relaxed text-white/75 sm:text-xl">
              {lede}
            </p>
          )}

          {breadcrumbs.length > 0 && (
            <nav data-page-hero="breadcrumbs" aria-label="Breadcrumb" className="mt-5">
              <ol className="flex flex-wrap items-center gap-2 text-base text-white/60">
                <li className="flex items-center gap-2">
                  <Link to="/" className="transition-colors hover:text-white">
                    <HomeIcon className="size-[18px]" aria-hidden />
                  </Link>
                </li>
                {breadcrumbs.map((crumb, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <ChevronRightIcon className="size-4 opacity-50" aria-hidden />
                    {crumb.to ? (
                      <Link to={crumb.to} className="transition-colors hover:text-white">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-white/90 font-semibold">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {children && (
            <div data-page-hero="actions" className="mt-8 flex flex-wrap items-center gap-3.5">
              {children}
            </div>
          )}
        </div>

        {/* Decorative shapes column */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <ShapesComponent />
        </div>
      </div>
    </section>
  )
}