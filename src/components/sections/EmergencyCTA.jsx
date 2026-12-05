import { ArrowRightIcon, CalendarClockIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useLeadStore from '@/store/useLeadStore'

export default function EmergencyCTA() {
  const openForm = useLeadStore((s) => s.openForm)
  const openContact = useLeadStore((s) => s.openContact)

  return (
    <section
      aria-labelledby="emergency-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#16232f_0%,#1f2d3d_55%,#0f3a63_120%)] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[12%] size-80 rounded-full bg-med-green/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-[6%] size-72 rounded-full bg-med-blue-light/25 blur-3xl"
      />

      <div className="relative mx-auto flex   flex-col items-start gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-2xl">
          <h2
            id="emergency-heading"
            className="font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-white"
          >
            Need qualified healthcare staff <span className="text-med-green-light">quickly?</span>
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-white/70">
            Sickness, surge or sudden census change. Tell us the gap, and verified professionals can
            be matched the same day.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <Button size="lg" variant="accent" onClick={() => openForm()}>
            Request Staff
            <ArrowRightIcon aria-hidden />
          </Button>
          <Button size="lg" variant="glass-light" onClick={() => openContact()}>
            <CalendarClockIcon aria-hidden />
            Book Consultation
          </Button>
        </div>
      </div>
    </section>
  )
}