import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BadgeCheckIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import TeamGrid from '@/components/sections/TeamGrid'
import CTASection from '@/components/sections/CTASection'
import NotFoundPage from '@/pages/NotFoundPage'
import usePageMeta from '@/hooks/usePageMeta'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import TEAM from '@/data/team'

const TILE_TONES = {
  blue: 'bg-[linear-gradient(135deg,#004b8d_0%,#0068b5_70%,#29a8e0_120%)] text-white',
  green: 'bg-[linear-gradient(135deg,#4daa1a_0%,#6bcb2d_70%,#8edb4f_120%)] text-ink',
}

export default function TeamMemberPage() {
  const { slug } = useParams()
  const member = TEAM.find((m) => m.slug === slug)
  const rootRef = useRef(null)

  usePageMeta(
    member ? `${member.name}, ${member.role}` : 'Profile Not Found',
    member
      ? `Meet ${member.name}, ${member.role} at Mediline. ${member.teaser}`
      : undefined,
  )

  useGSAP(
    () => {
      if (!member) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      const tl = gsap.timeline({ defaults: { ease: EASE.out } })
      tl.from('[data-profile="avatar"]', { scale: 0.8, opacity: 0, duration: 0.6, delay: 0.15 })
        .from('[data-profile="name"]', { y: 24, opacity: 0, duration: 0.7 }, '-=0.3')
        .from('[data-profile="meta"]', { y: 16, opacity: 0, duration: 0.6 }, '-=0.35')
        .from('[data-profile="bio"] > p', { y: 22, opacity: 0, duration: 0.65, stagger: 0.12 }, '-=0.2')
        .from('[data-profile="expertise"] > li', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.2')
    },
    { scope: rootRef, dependencies: [member?.slug] },
  )

  if (!member) return <NotFoundPage />

  return (
    <>
      {/* Profile header band */}
      <section
        className="relative isolate overflow-hidden bg-[linear-gradient(128deg,#003a6e_0%,#004b8d_38%,#0068b5_72%,#29a8e0_115%)] pt-32 pb-24 lg:pt-36 lg:pb-28"
        aria-labelledby="profile-heading"
      >
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-28 right-[8%] size-[24rem] rounded-full bg-med-green/15 blur-3xl" />
          <div className="absolute bottom-[-6rem] left-[6%] size-[22rem] rounded-full bg-med-blue-light/20 blur-3xl" />
        </div>

        <div ref={rootRef} className="relative mx-auto   px-4 sm:px-6 lg:px-10">
          <Link
            to="/about#team"
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
          >
            <ArrowLeftIcon className="size-4" aria-hidden />
            Back to the team
          </Link>

          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            {/* Monogram / photo */}
            {member.photo ? (
              <img
                data-profile="avatar"
                src={member.photo}
                alt={`Portrait of ${member.name}`}
                width="128"
                height="128"
                className="size-32 shrink-0 rounded-3xl object-cover shadow-[0_16px_48px_rgba(0,30,60,0.35)]"
              />
            ) : (
              <span
                data-profile="avatar"
                aria-hidden="true"
                className={`flex size-32 shrink-0 items-center justify-center rounded-3xl font-display text-4xl font-bold tracking-tight shadow-[0_16px_48px_rgba(0,30,60,0.35)] ${TILE_TONES[member.tone]}`}
              >
                {member.initials}
              </span>
            )}

            <div>
              <h1
                id="profile-heading"
                data-profile="name"
                className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight text-white"
              >
                {member.name}
              </h1>
              <p data-profile="meta" className="mt-3 text-lg font-medium text-med-green-light">
                {member.role}
                {member.credential ? `, ${member.credential}` : ''}
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-white/60">
                {member.region}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section aria-label={`Biography of ${member.name}`} className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid   grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div data-profile="bio" className="lg:col-span-7">
            <h2 className="sr-only">Biography</h2>
            {member.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-6 text-[17px] leading-relaxed text-body first:mt-0 first:text-[19px] first:text-heading sm:first:text-xl">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#d5e6f5] bg-[linear-gradient(150deg,#eaf5fc_0%,#ffffff_55%,#f4fbe9_100%)] p-7 shadow-card lg:p-8">
              <h2 className="font-display text-lg font-semibold text-heading">Areas of focus</h2>
              <ul data-profile="expertise" className="mt-5 space-y-3.5">
                {member.expertise.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-body">
                    <span className="mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full bg-[#eaf7dd]">
                      <BadgeCheckIcon className="size-3.5 text-med-green-dark" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-line/70 pt-5">
                <p className="text-[15px] leading-relaxed text-body">
                  Want to work with {member.name.split(' ')[0]}’s team?
                </p>
                <Link
                  to="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-med-blue transition-all duration-300 hover:gap-2.5 hover:underline underline-offset-4"
                >
                  Start a conversation
                  <ArrowRightIcon className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* More of the team */}
      <TeamGrid
        excludeSlug={member.slug}
        eyebrow="More Of The Team"
        title="The rest of the leadership bench"
        body="Every profile is one click away — meet the rest of the people who keep your floors covered."
      />

      <CTASection />
    </>
  )
}