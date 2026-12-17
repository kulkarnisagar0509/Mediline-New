import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { CheckCircle2Icon, ClockIcon, PhoneIcon, MailIcon, ShieldCheckIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label, Input, Textarea } from '@/components/ui/field'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import useLeadStore from '@/store/useLeadStore'

const PROMISES = [
  { icon: ClockIcon, text: 'A recruiter responds within one business hour, 7 days a week.' },
  { icon: ShieldCheckIcon, text: 'No obligation. Every request is reviewed against availability first.' },
  { icon: PhoneIcon, text: 'Prefer to talk? Call +1 365 298 4540 and speak with a real coordinator.' },
]

function FieldError({ message }) {
  if (!message) return null
  return <p role="alert" className="mt-1.5 text-[13px] font-medium text-[#b0483c]">{message}</p>
}

export default function LeadForm() {
  const rootRef = useRef(null)
  const presetPosition = useLeadStore((s) => s.presetPosition)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      organization: '',
      facilityType: '',
      positionRequired: '',
      staffCount: '1',
      email: '',
      phone: '',
      message: '',
    },
  })

  // Pre-fill position when presetPosition is set (e.g. from StaffingCategories)
  const prevPresetRef = useRef('')
  if (presetPosition && presetPosition !== prevPresetRef.current) {
    prevPresetRef.current = presetPosition
    setValue('positionRequired', presetPosition, { shouldValidate: false })
  }

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-form-aside] > *', { immediateRender: false,
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      })
      gsap.from('[data-form-card]', { immediateRender: false,
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 68%', once: true },
      })
    },
    { scope: rootRef },
  )

  const onSubmit = async (data) => {
    setServerError(false)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
      setSubmitted(true)
      reset()
    } catch {
      // Keep the visitor in control of their data: nothing is lost on failure.
      setServerError(true)
    }
  }

  return (
    <section
      ref={rootRef}
      id="request-staff"
      aria-labelledby="lead-heading"
      className="bg-soft-white py-16 lg:py-20"
    >
      <div className="mx-auto grid   grid-cols-1 items-start gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <aside data-form-aside className="lg:col-span-5">
          <h2 id="lead-heading" className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-tight text-heading">
            Tell us what your facility needs
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-body">
            One request starts the conversation. No obligation, no call centre, no recycled
            candidate lists.
          </p>

          <ul className="mt-10 space-y-6">
            {PROMISES.map((p) => (
              <li key={p.text} className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white shadow-card">
                  <p.icon className="size-5 text-med-blue" aria-hidden />
                </span>
                <p className="pt-2 text-[15px] leading-relaxed text-body">{p.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-7 text-sm font-medium text-heading">
            <a href="tel:+13652984540" className="flex items-center gap-2 transition-colors hover:text-med-blue">
              <PhoneIcon className="size-4 text-med-blue" aria-hidden /> +1 365 298 4540
            </a>
            <a href="mailto:info@mediline.ca" className="flex items-center gap-2 transition-colors hover:text-med-blue">
              <MailIcon className="size-4 text-med-blue" aria-hidden /> info@mediline.ca
            </a>
          </div>
        </aside>

        <div className="lg:col-span-7">
          <div
            data-form-card
            className="rounded-2xl border border-line bg-white p-7 shadow-lift sm:p-9"
          >
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-[#eaf7dd]">
                  <CheckCircle2Icon className="size-8 text-med-green-dark" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-heading">
                  Request received
                </h3>
                <p className="mt-3 max-w-[42ch] leading-relaxed text-body">
                  A staffing coordinator will reach out within one business hour with availability
                  for your request.
                </p>
                <Button variant="outline" className="mt-8" onClick={() => setSubmitted(false)}>
                  Submit another request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="lf-name">Name</Label>
                    <Input
                      id="lf-name"
                      className="mt-2"
                      placeholder="Your full name"
                      aria-invalid={!!errors.name}
                      {...register('name', {
                        required: 'Please enter your name.',
                        minLength: { value: 2, message: 'Name looks too short.' },
                      })}
                    />
                    <FieldError message={errors.name?.message} />
                  </div>

                  <div>
                    <Label htmlFor="lf-org">Organization</Label>
                    <Input
                      id="lf-org"
                      className="mt-2"
                      placeholder="Facility or company name"
                      aria-invalid={!!errors.organization}
                      {...register('organization', { required: 'Please enter your organization.' })}
                    />
                    <FieldError message={errors.organization?.message} />
                  </div>

                  <div>
                    <Label htmlFor="lf-facility">Facility Type</Label>
                    <Input
                      id="lf-facility"
                      className="mt-2"
                      placeholder="e.g. Long-Term Care Facility"
                      aria-invalid={!!errors.facilityType}
                      {...register('facilityType', { required: 'Please enter your facility type.' })}
                    />
                    <FieldError message={errors.facilityType?.message} />
                  </div>

                  <div>
                    <Label htmlFor="lf-position">Position Required</Label>
                    <Input
                      id="lf-position"
                      className="mt-2"
                      placeholder="e.g. RN Staffing, PSW, Multiple roles"
                      aria-invalid={!!errors.positionRequired}
                      {...register('positionRequired', { required: 'Please enter the position required.' })}
                    />
                    <FieldError message={errors.positionRequired?.message} />
                  </div>

                  <div>
                    <Label htmlFor="lf-count">Number of Staff</Label>
                    <Input
                      id="lf-count"
                      type="number"
                      min="1"
                      className="mt-2"
                      aria-invalid={!!errors.staffCount}
                      {...register('staffCount', {
                        required: 'How many staff do you need?',
                        min: { value: 1, message: 'Minimum of 1.' },
                        max: { value: 500, message: 'For large orders we will call you.' },
                      })}
                    />
                    <FieldError message={errors.staffCount?.message} />
                  </div>

                  <div>
                    <Label htmlFor="lf-email">Email</Label>
                    <Input
                      id="lf-email"
                      type="email"
                      className="mt-2"
                      placeholder="name@facility.ca"
                      aria-invalid={!!errors.email}
                      {...register('email', {
                        required: 'We need an email to respond.',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'That email does not look valid.' },
                      })}
                    />
                    <FieldError message={errors.email?.message} />
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="lf-phone">Phone</Label>
                    <Input
                      id="lf-phone"
                      type="tel"
                      className="mt-2"
                      placeholder="e.g. (416) 555-0147"
                      aria-invalid={!!errors.phone}
                      {...register('phone', {
                        required: 'A phone number speeds up urgent requests.',
                        minLength: { value: 7, message: 'Phone number looks too short.' },
                      })}
                    />
                    <FieldError message={errors.phone?.message} />
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="lf-message">Message</Label>
                    <Textarea
                      id="lf-message"
                      className="mt-2"
                      placeholder="Shift patterns, start date, unit details, anything that helps us prepare."
                      {...register('message', { maxLength: { value: 1500, message: 'Keep it under 1500 characters.' } })}
                    />
                    <FieldError message={errors.message?.message} />
                  </div>
                </div>

                {serverError && (
                  <p role="alert" className="mt-5 rounded-xl border border-[#f2d5d0] bg-[#fdf3f1] px-4 py-3 text-sm text-[#b0483c]">
                    We could not submit your request just now. Please try again, or call +1 365 298 4540.
                  </p>
                )}

                <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
                  <p className="text-[13px] leading-snug text-ink-muted">
                    Your information stays with our staffing team. We never share requests with third parties.
                  </p>
                  <Button type="submit" size="lg" disabled={isSubmitting} className="shrink-0">
                    {isSubmitting ? 'Sending…' : 'Submit Request'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}