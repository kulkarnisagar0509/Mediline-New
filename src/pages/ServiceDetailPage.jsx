import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BadgeCheckIcon,
  CheckIcon,
  UsersRoundIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'
import CTASection from '@/components/sections/CTASection'
import NotFoundPage from '@/pages/NotFoundPage'
import usePageMeta from '@/hooks/usePageMeta'
import useLeadStore from '@/store/useLeadStore'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SERVICES from '@/data/services'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = SERVICES.find((s) => s.slug === slug)
  const rootRef = useRef(null)
  const openForm = useLeadStore((s) => s.openForm)

  usePageMeta(
    service ? `${service.name} Services` : 'Service Not Found',
    service ? service.body : undefined,
  )

  useGSAP(
    () => {
      if (!service) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      const tl = gsap.timeline({ defaults: { ease: EASE.out } })
      tl.from('[data-service="image"]', { y: 34, opacity: 0, scale: 0.98, duration: 0.9, delay: 0.2 })
        .from('[data-service="overview"] > *', { y: 22, opacity: 0, duration: 0.65, stagger: 0.12 }, '-=0.4')
        .from('[data-service="highlights"] > *', { y: 16, opacity: 0, duration: 0.5, stagger: 0.07 }, '-=0.2')
        .from('[data-service="roles"]', { y: 20, opacity: 0, duration: 0.6 }, '-=0.2')
    },
    { scope: rootRef, dependencies: [service?.slug] },
  )

  if (!service) return <NotFoundPage />

  const index = SERVICES.findIndex((s) => s.slug === service.slug)
  const related = [1, 2, 3].map((offset) => SERVICES[(index + offset) % SERVICES.length])

  return (
    <>
      <PageHero
        variant="detail"
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: service.name },
        ]}
        eyebrow="Care Services"
        title={
          <>
            {service.name} — <span className="text-med-green-light">Done Properly</span>
          </>
        }
        lede={service.body}
      >
        <Button size="lg" variant="accent" onClick={() => openForm()}>
          Request Staff
          <ArrowRightIcon aria-hidden />
        </Button>
        <Button size="lg" variant="glass-light" asChild>
          <Link to="/services">
            <ArrowLeftIcon aria-hidden />
            All Services
          </Link>
        </Button>
      </PageHero>

      <section ref={rootRef} aria-label={`${service.name} details`} className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid   grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          {/* Overview column */}
          <div className="lg:col-span-7">
            <div
              data-service="image"
              className="relative overflow-hidden rounded-2xl border border-line shadow-card"
            >
              <img
                src={service.image}
                alt={service.alt}
                width="900"
                height="560"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,75,141,0.18)_0%,rgba(0,104,181,0.04)_55%,rgba(0,58,110,0.28)_100%)] mix-blend-multiply"
              />
            </div>

            <div data-service="overview" className="mt-10">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-heading lg:text-[1.7rem]">
                How this service works in your facility
              </h2>
              {service.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-5 text-[17px] leading-relaxed text-body">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Roles that deliver this service */}
            <div data-service="roles" className="mt-10 rounded-2xl border border-[#d5e6f5] bg-[#eef5fb] p-7">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-heading">
                <UsersRoundIcon className="size-5 text-med-blue" aria-hidden />
                Professionals we place for this service
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {service.roles.map((role) => (
                  <li
                    key={role}
                    className="rounded-full border border-[#c9def0] bg-white px-4 py-2 text-sm font-semibold text-heading"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Highlights sidebar */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#d5e6f5] bg-[linear-gradient(150deg,#eaf5fc_0%,#ffffff_55%,#f4fbe9_100%)] p-7 shadow-card lg:sticky lg:top-28 lg:p-8">
              <h2 className="font-display text-lg font-semibold text-heading">What's included</h2>
              <ul data-service="highlights" className="mt-5 space-y-3.5">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-body">
                    <span className="mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full bg-[#eaf7dd]">
                      <CheckIcon className="size-3.5 text-med-green-dark" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-line/70 pt-5">
                <p className="text-[15px] leading-relaxed text-body">
                  Every professional arrives with a complete, current credential file — verified
                  before their first shift.
                </p>
                <Button className="mt-4 w-full" onClick={() => openForm()}>
                  Request {service.name} Staff
                  <ArrowRightIcon aria-hidden />
                </Button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted">
                  <BadgeCheckIcon className="size-3.5 text-med-green-dark" aria-hidden />
                  Coordinator responds within one business hour
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related services */}
      <section aria-labelledby="related-services-heading" className="border-t border-line bg-soft-white py-20 lg:py-28">
        <div className="mx-auto   px-4 sm:px-6 lg:px-10">
          <h2
            id="related-services-heading"
            className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold tracking-tight text-heading"
          >
            Related care services
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-med-blue/25 hover:shadow-[0_8px_40px_rgba(0,104,181,0.12)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#eef5fb] transition-transform duration-300 group-hover:scale-110">
                  <svc.icon className="size-6 text-med-blue" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-heading transition-colors duration-300 group-hover:text-med-blue">
                  {svc.name}
                </h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-body">{svc.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-med-blue transition-all duration-300 group-hover:gap-2.5">
                  View Details
                  <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}