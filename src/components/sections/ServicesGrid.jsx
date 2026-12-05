import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SERVICES from '@/data/services'

/**
 * Full care-service catalog grid — the full-catalog version of the home
 * ServicesOverview card, driven by src/data/services.js. Used on the
 * Services page; cards intentionally omit per-card CTAs in favour of the
 * page-level conversion band.
 */
export default function ServicesGrid() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-svcfull-card]', {
        immediateRender: false,
        y: 44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 74%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="care-services"
      aria-labelledby="care-services-heading"
      className="bg-white py-24 lg:py-32"
    >
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <h2 id="care-services-heading" className="sr-only">
          Care services offered by Mediline
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc) => (
            <Link
              key={svc.slug}
              to={`/services/${svc.slug}`}
              aria-label={`View details for ${svc.name}`}
            >
              <article
                id={svc.slug}
                data-svcfull-card
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-500 ease-out hover:-translate-y-2 hover:border-med-blue/25 hover:shadow-[0_8px_40px_rgba(0,104,181,0.12)]"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.alt}
                    width="900"
                    height="560"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent transition-opacity duration-500 group-hover:from-black/30"
                  />
                  <span className="absolute bottom-4 left-5 flex size-12 items-center justify-center rounded-xl bg-white/95 shadow-card backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <svc.icon className="size-6 text-med-blue" aria-hidden />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-semibold text-heading transition-colors duration-300 group-hover:text-med-blue">
                    {svc.name}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-body">{svc.body}</p>
                  <div className="mt-6">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-med-blue transition-all duration-300 group-hover:gap-2.5">
                      View Details
                      <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}