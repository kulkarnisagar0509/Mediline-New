import { useRef } from 'react'
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const POSTS = [
  {
    title: 'What Ontario’s 2026 staffing targets mean for long-term care operators',
    category: 'Policy',
    readTime: '6 min read',
    date: 'Sep 2, 2026',
    seed: 'mediline-insight-policy',
  },
  {
    title: 'Retention beats recruitment: keeping the PSWs you already trained',
    category: 'Workforce',
    readTime: '8 min read',
    date: 'Aug 19, 2026',
    seed: 'mediline-insight-retention',
  },
  {
    title: 'A facility manager’s guide to surviving flu season roster gaps',
    category: 'Operations',
    readTime: '5 min read',
    date: 'Aug 5, 2026',
    seed: 'mediline-insight-flu',
  },
]

export default function Insights() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-post]', { immediateRender: false,
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="insights" aria-labelledby="insights-heading" className="bg-white py-24 lg:py-32">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          title="Healthcare insights from the floor, not the boardroom"
          body="Practical guidance for operators, administrators and directors of care."
        />

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {POSTS.map((p) => (
            <article key={p.title} data-post className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl">
                {/* TODO: replace with real editorial imagery, 1280x800 */}
                <img
                  src={`https://picsum.photos/seed/${p.seed}/1280/800`}
                  alt=""
                  width="1280"
                  height="800"
                  loading="lazy"
                  className="aspect-[8/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs font-semibold">
                <span className="rounded-full bg-[#eaf3fb] px-2.5 py-1 text-med-blue">{p.category}</span>
                <span className="text-ink-muted">{p.readTime}</span>
                <span className="text-ink-muted">{p.date}</span>
              </div>
              <h3 className="mt-3.5 font-display text-xl leading-snug font-semibold text-heading transition-colors duration-200 group-hover:text-med-blue">
                {p.title}
              </h3>
              <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-med-blue">
                Read article
                <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#insights"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-heading shadow-card transition-all duration-200 hover:border-med-blue hover:text-med-blue active:scale-[0.98]"
          >
            Browse all insights
            <ArrowRightIcon className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}