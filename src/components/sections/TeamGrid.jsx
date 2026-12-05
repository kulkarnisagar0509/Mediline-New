import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'
import TEAM from '@/data/team'

const TILE_TONES = {
  blue: 'bg-[linear-gradient(135deg,#004b8d_0%,#0068b5_70%,#29a8e0_120%)] text-white',
  green: 'bg-[linear-gradient(135deg,#4daa1a_0%,#6bcb2d_70%,#8edb4f_120%)] text-ink',
}

/**
 * Leadership grid. Monogram tiles instead of stock portraits so placeholder
 * profiles still look intentional — swap in real photography per member by
 * adding a `photo` field in src/data/team.js.
 */
export default function TeamGrid({
  excludeSlug,
  eyebrow = 'Leadership Team',
  title = 'The people behind every placement',
  body = 'Operators, clinicians, schedulers and compliance specialists who have run the floors, filled the gaps, and passed the inspections.',
}) {
  const rootRef = useRef(null)
  const members = excludeSlug ? TEAM.filter((m) => m.slug !== excludeSlug) : TEAM

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-team-card]', {
        immediateRender: false,
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 74%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="team" aria-labelledby="team-heading" className="bg-white py-24 lg:py-32">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader eyebrow={eyebrow} title={title} body={body} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article
              key={member.slug}
              data-team-card
              className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-med-blue/25 hover:shadow-[0_8px_40px_rgba(0,104,181,0.12)]"
            >
              <div className="flex items-center gap-5">
                {/* Monogram tile (photo slot) */}
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`Portrait of ${member.name}`}
                    width="72"
                    height="72"
                    loading="lazy"
                    className="size-18 shrink-0 rounded-2xl object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`flex size-18 shrink-0 items-center justify-center rounded-2xl font-display text-xl font-bold tracking-tight shadow-card transition-transform duration-300 group-hover:scale-105 ${
                      TILE_TONES[member.tone]
                    }`}
                  >
                    {member.initials}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold leading-snug text-heading">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-med-blue">
                    {member.role}
                    {member.credential ? `, ${member.credential}` : ''}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    {member.region}
                  </p>
                </div>
              </div>

              <p className="mt-5 flex-1 text-[15px] leading-relaxed text-body">{member.teaser}</p>

              <Link
                to={`/team/${member.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-med-blue transition-all duration-300 group-hover:gap-2.5 hover:underline underline-offset-4"
                aria-label={`View ${member.name}’s profile`}
              >
                View Profile
                <ArrowRightIcon className="size-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}