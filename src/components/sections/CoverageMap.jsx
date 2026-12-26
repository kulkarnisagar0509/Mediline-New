import { useRef } from 'react'
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

export default function CoverageMap() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-office-card]', {
        immediateRender: false,
        y: 36,
        opacity: 0,
        duration: 0.65,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      })
      gsap.from('[data-office-map]', {
        immediateRender: false,
        opacity: 0,
        duration: 0.9,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 68%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="offices" aria-labelledby="offices-heading" className="bg-white py-24 lg:py-32">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          title="Our Office"
          body="Visit us or get in touch — our team is ready to help you find the right staffing solution."
        />

        {/* Contact details */}
        <div data-office-card className="mt-14">
          <div className="rounded-2xl border border-line bg-soft-white p-8 shadow-card">
            <h3 className="font-display text-2xl font-semibold text-heading">Mediline Healthcare</h3>
            <p className="mt-2 text-[15px] text-body">North Bay &amp; Mississauga Offices</p>

            <div className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-med-blue/10">
                  <MapPinIcon className="size-5 text-med-blue" aria-hidden />
                </span>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] leading-relaxed text-body">
                  <p>
                    Suite 97, Port North Bay<br />
                    222 Main Street East<br />
                    North Bay, ON P1B 1B1, Canada
                  </p>
                  <p>
                    600 Matheson Blvd W, Unit 5<br />
                    Mississauga, ON L5R 4B8, Canada
                  </p>
                </div>
              </div>

              <a href="tel:+13652984540" className="flex items-start gap-3.5 text-[15px] text-body transition-colors duration-200 hover:text-med-blue">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-med-green/10">
                  <PhoneIcon className="size-5 text-med-green-dark" aria-hidden />
                </span>
                +1 365 298 4540
              </a>

              <a href="mailto:info@mediline.ca" className="flex items-start gap-3.5 text-[15px] text-body transition-colors duration-200 hover:text-med-blue">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-med-blue/10">
                  <MailIcon className="size-5 text-med-blue" aria-hidden />
                </span>
                info@mediline.ca
              </a>

              <div className="flex items-start gap-3.5 text-[15px] text-body">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-med-green/10">
                  <ClockIcon className="size-5 text-med-green-dark" aria-hidden />
                </span>
                <div>
                  <p>Monday – Friday</p>
                  <p className="font-semibold text-heading">8:00 AM – 8:00 PM EST</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map embed */}
        <div data-office-map className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { name: 'North Bay', q: '222 Main Street East, North Bay, ON P1B 1B1, Canada' },
              { name: 'Mississauga', q: '600 Matheson Boulevard West, Unit 5, Mississauga, ON L5R 4B8, Canada' },
            ].map((o) => (
              <div key={o.name} className="overflow-hidden rounded-2xl border border-line shadow-card">
                <iframe
                  title={`Mediline Healthcare — ${o.name} Office`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(o.q)}&output=embed`}
                  width="100%"
                  height="380"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}