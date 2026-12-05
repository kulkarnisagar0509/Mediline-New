import { useRef } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'

const FAQS = [
  {
    q: 'What roles can you staff?',
    a: 'Registered Nurses (RNs), Registered Practical Nurses (RPNs), Personal Support Workers (PSWs), Registered Social Workers (RSWs), dietary aides, housekeeping staff, 1-to-1 support workers, and more — across long-term care, retirement, hospital, and community settings.',
  },
  {
    q: 'How quickly can you fill a shift?',
    a: 'Same-day fills are common for PSW and support-staff requests; nursing fills typically land within 24 to 72 hours. For urgent openings, call us directly and a coordinator will triage your request immediately.',
  },
  {
    q: 'Are your staff screened and credentialed?',
    a: 'Yes. Every professional completes college registration verification, criminal record and vulnerable sector screening, immunization verification, employment validation, and reference checks — and files are maintained continuously, not just at hire.',
  },
  {
    q: 'Can we request the same staff repeatedly?',
    a: 'That is exactly what we prefer. Recurring, named assignments improve continuity for your residents, and clients can request specific professionals back by name whenever they are available.',
  },
  {
    q: 'Do you offer permanent placement, or only shift coverage?',
    a: 'Both. We provide temporary coverage, contract blocks, and permanent placement — and many facilities start with shift coverage, then convert their best fits into permanent hires through us.',
  },
]

export default function FAQ() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-faq-wrap]', {
        immediateRender: false,
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 75%', once: true },
      })

      // Stagger accordion items
      gsap.from('[data-faq-item]', {
        immediateRender: false,
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 70%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="faq" aria-labelledby="faq-heading" className="bg-white py-28 lg:py-36">
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="FAQ"
          title={<>Frequently Asked Questions</>}
          body="Answers to common questions about our staffing services, vetting process, and what working with Mediline looks like."
        />

        <div data-faq-wrap className="mx-auto mt-14 max-w-3xl">
          <Accordion type="single" collapsible>
            {FAQS.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q} data-faq-item>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}