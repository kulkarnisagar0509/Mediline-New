import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon, ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'
import LeadForm from '@/components/sections/LeadForm'
import usePageMeta from '@/hooks/usePageMeta'
import useLeadStore from '@/store/useLeadStore'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import { useRef } from 'react'

export default function ContactPage() {
  usePageMeta(
    'Contact Our Staffing Team',
    'Request healthcare staff or book a consultation — a Mediline coordinator responds within one business hour, seven days a week.',
  )

  const detailsRef = useRef(null)
  const openForm = useLeadStore((s) => s.openForm)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-contact-card]', {
        immediateRender: false,
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: detailsRef.current, start: 'top 78%', once: true },
      })
    },
    { scope: detailsRef },
  )

  return (
    <>
      {/* 1. Hero */}
      <PageHero
        variant="contact"
        breadcrumbs={[{ label: 'Contact' }]}
        eyebrow="Contact Us"
        title={
          <>
            Let's Get In Touch — <span className="text-med-green-light">We're Ready When You Are</span>
          </>
        }
        lede="Tell us which positions you need and how many. A coordinator responds within one business hour with real availability — no call centre, no obligation."
      >
        <Button size="lg" variant="accent" onClick={() => openForm()}>
          Request Staff
          <ArrowRightIcon aria-hidden />
        </Button>
        <Button size="lg" variant="glass-light" asChild>
          <a href="tel:+13652984540">Call +1 365 298 4540</a>
        </Button>
      </PageHero>

      {/* 2. Contact details */}
      <section ref={detailsRef} aria-label="Contact details" className="bg-white py-16 lg:py-20">
        <div className="mx-auto   px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold tracking-tight text-heading">
            Get in touch
          </h2>
          <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-body">
            Our team is standing by to match you with the right professionals. Reach out by phone, email, or visit our North Bay or Mississauga office.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <a
              data-contact-card
              href="tel:+13652984540"
              className="group flex flex-col items-center rounded-2xl border border-line bg-soft-white p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-med-blue/30 hover:shadow-lift"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-med-blue/10 transition-colors duration-300 group-hover:bg-med-blue/15">
                <PhoneIcon className="size-6 text-med-blue" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-heading">Call Us</h3>
              <p className="mt-1.5 text-[15px] text-body">+1 365 298 4540</p>
              <p className="mt-1 text-sm text-ink-muted">Mon–Fri, 8 AM–8 PM EST</p>
            </a>

            <a
              data-contact-card
              href="mailto:info@mediline.ca"
              className="group flex flex-col items-center rounded-2xl border border-line bg-soft-white p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-med-blue/30 hover:shadow-lift"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-med-green/10 transition-colors duration-300 group-hover:bg-med-green/15">
                <MailIcon className="size-6 text-med-green-dark" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-heading">Email Us</h3>
              <p className="mt-1.5 text-[15px] text-body">info@mediline.ca</p>
              <p className="mt-1 text-sm text-ink-muted">Replies within 1 hour</p>
            </a>

            <div
              data-contact-card
              className="group flex flex-col items-center rounded-2xl border border-line bg-soft-white p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-med-blue/30 hover:shadow-lift"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-med-blue/10 transition-colors duration-300 group-hover:bg-med-blue/15">
                <ClockIcon className="size-6 text-med-blue" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-heading">Business Hours</h3>
              <p className="mt-1.5 text-[15px] text-body">Monday – Friday</p>
              <p className="mt-1 text-sm font-semibold text-heading">8:00 AM – 8:00 PM EST</p>
            </div>

            <a
              data-contact-card
              href="#offices"
              className="group flex flex-col items-center rounded-2xl border border-line bg-soft-white p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-med-blue/30 hover:shadow-lift sm:col-span-3 lg:col-span-2"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-med-green/10 transition-colors duration-300 group-hover:bg-med-green/15">
                <MapPinIcon className="size-6 text-med-green-dark" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-heading">Visit Us</h3>
              <div className="mt-3 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-line">
                <address className="not-italic sm:px-3">
                  <p className="text-xs font-semibold tracking-wide text-med-green-dark uppercase">North Bay</p>
                  <p className="mt-1 text-[15px] text-body">Suite 97, Port North Bay</p>
                  <p className="text-[15px] text-body">222 Main Street East</p>
                  <p className="mt-0.5 text-sm text-ink-muted">North Bay, ON P1B 1B1</p>
                </address>
                <address className="not-italic sm:px-3">
                  <p className="text-xs font-semibold tracking-wide text-med-green-dark uppercase">Mississauga</p>
                  <p className="mt-1 text-[15px] text-body">600 Matheson Blvd W</p>
                  <p className="text-[15px] text-body">Unit 5</p>
                  <p className="mt-0.5 text-sm text-ink-muted">Mississauga, ON L5R 4B8</p>
                </address>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Lead form */}
      <LeadForm />

      {/* 4. Map & office location */}
      <section id="offices" aria-label="Office locations" className="scroll-mt-24 bg-white pb-16 pt-0 lg:pb-20">
        <div className="mx-auto   px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold tracking-tight text-heading">
            Our Offices
          </h2>
          <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-body">
            Drop by one of our offices or reach out — we're here to support your staffing needs in person and online.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              { name: 'North Bay', line1: 'Suite 97, Port North Bay, 222 Main Street East', line2: 'North Bay, ON P1B 1B1, Canada', q: '222 Main Street East, North Bay, ON P1B 1B1, Canada' },
              { name: 'Mississauga', line1: '600 Matheson Boulevard West, Unit 5', line2: 'Mississauga, ON L5R 4B8, Canada' },
            ].map((o) => (
              <div key={o.name}>
                <h3 className="font-display text-lg font-semibold text-heading">{o.name} Office</h3>
                <p className="mt-1 text-[15px] text-body">{o.line1}, {o.line2}</p>
                <div className="mt-3 overflow-hidden rounded-2xl border border-line shadow-card">
                  <iframe
                    title={`Mediline Healthcare — ${o.name} Office`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(o.q ?? `${o.line1}, ${o.line2}`)}&output=embed`}
                    width="100%"
                    height="380"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}