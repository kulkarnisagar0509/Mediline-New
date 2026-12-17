import { useEffect, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { useForm } from 'react-hook-form'
import { XIcon, CheckCircle2Icon, ClockIcon, PhoneIcon, ShieldCheckIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label, Input, Textarea } from '@/components/ui/field'
import useLeadStore from '@/store/useLeadStore'

const PROMISES = [
  { icon: ClockIcon, text: 'Responds within one business hour.' },
  { icon: ShieldCheckIcon, text: 'No obligation. Reviewed against availability first.' },
  { icon: PhoneIcon, text: 'Prefer to talk? Call +1 365 298 4540.' },
]

function FieldError({ message }) {
  if (!message) return null
  return <p role="alert" className="mt-1 text-xs font-medium text-[#b0483c]">{message}</p>
}

export default function LeadFormModal() {
  const formOpen = useLeadStore((s) => s.formOpen)
  const presetPosition = useLeadStore((s) => s.presetPosition)
  const contactIntent = useLeadStore((s) => s.contactIntent)
  const closeForm = useLeadStore((s) => s.closeForm)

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

  // Pre-fill position when presetPosition changes
  useEffect(() => {
    if (formOpen && presetPosition) {
      setValue('positionRequired', presetPosition, { shouldValidate: false })
    }
  }, [formOpen, presetPosition, setValue])

  // Reset form state when modal opens
  useEffect(() => {
    if (formOpen) {
      setSubmitted(false)
      setServerError(false)
      reset()
      if (presetPosition) {
        setValue('positionRequired', presetPosition, { shouldValidate: false })
      }
    }
  }, [formOpen, presetPosition, reset, setValue])

  // Close on Escape
  useEffect(() => {
    if (!formOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeForm()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [formOpen, closeForm])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (formOpen) {
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [formOpen])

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
    } catch {
      setServerError(true)
    }
  }

  const handleBackdropClick = useCallback((e) => {
    if (e.target === e.currentTarget) closeForm()
  }, [closeForm])

  if (!formOpen) return null

  const isConsultation = contactIntent === 'consultation'
  const heading = isConsultation ? 'Book a Consultation' : 'Request Staff'
  const subheading = isConsultation
    ? 'Tell us about your facility and a staffing coordinator will reach out within one business hour.'
    : 'One request starts the conversation. No obligation, no recycled candidate lists.'

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
      aria-label={heading}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

      {/* Modal card */}
      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-line px-6 py-5 sm:px-8">
          <div className="min-w-0 pr-4">
            <h2 className="font-display text-xl font-bold tracking-tight text-heading sm:text-2xl">
              {heading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-body sm:text-[15px]">{subheading}</p>
          </div>
          <button
            onClick={closeForm}
            className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-med-blue hover:text-med-blue"
            aria-label="Close"
          >
            <XIcon className="size-4" />
          </button>
        </div>

        {/* Body (scrollable) */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {submitted ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-[#eaf7dd]">
                <CheckCircle2Icon className="size-7 text-med-green-dark" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-heading">
                Request received
              </h3>
              <p className="mt-2 max-w-[42ch] leading-relaxed text-body">
                A staffing coordinator will reach out within one business hour with availability
                for your request.
              </p>
              <Button variant="outline" className="mt-6" onClick={closeForm}>
                Close
              </Button>
            </div>
          ) : (
            <>
              {/* Promises strip */}
              <ul className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-body">
                {PROMISES.map((p) => (
                  <li key={p.text} className="flex items-center gap-1.5">
                    <p.icon className="size-3.5 shrink-0 text-med-green" aria-hidden />
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="m-name">Name</Label>
                    <Input
                      id="m-name"
                      className="mt-1.5"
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
                    <Label htmlFor="m-org">Organization</Label>
                    <Input
                      id="m-org"
                      className="mt-1.5"
                      placeholder="Facility or company name"
                      aria-invalid={!!errors.organization}
                      {...register('organization', { required: 'Please enter your organization.' })}
                    />
                    <FieldError message={errors.organization?.message} />
                  </div>

                  <div>
                    <Label htmlFor="m-facility">Facility Type</Label>
                    <Input
                      id="m-facility"
                      className="mt-1.5"
                      placeholder="e.g. Long-Term Care Facility"
                      aria-invalid={!!errors.facilityType}
                      {...register('facilityType', { required: 'Please enter your facility type.' })}
                    />
                    <FieldError message={errors.facilityType?.message} />
                  </div>

                  <div>
                    <Label htmlFor="m-position">Position Required</Label>
                    <Input
                      id="m-position"
                      className="mt-1.5"
                      placeholder="e.g. RN Staffing, PSW, Multiple roles"
                      aria-invalid={!!errors.positionRequired}
                      {...register('positionRequired', { required: 'Please enter the position required.' })}
                    />
                    <FieldError message={errors.positionRequired?.message} />
                  </div>

                  <div>
                    <Label htmlFor="m-count">Number of Staff</Label>
                    <Input
                      id="m-count"
                      type="number"
                      min="1"
                      className="mt-1.5"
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
                    <Label htmlFor="m-email">Email</Label>
                    <Input
                      id="m-email"
                      type="email"
                      className="mt-1.5"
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
                    <Label htmlFor="m-phone">Phone</Label>
                    <Input
                      id="m-phone"
                      type="tel"
                      className="mt-1.5"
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
                    <Label htmlFor="m-message">Message</Label>
                    <Textarea
                      id="m-message"
                      className="mt-1.5"
                      placeholder="Shift patterns, start date, unit details, anything that helps us prepare."
                      {...register('message', { maxLength: { value: 1500, message: 'Keep it under 1500 characters.' } })}
                    />
                    <FieldError message={errors.message?.message} />
                  </div>
                </div>

                {serverError && (
                  <p role="alert" className="mt-4 rounded-xl border border-[#f2d5d0] bg-[#fdf3f1] px-4 py-3 text-sm text-[#b0483c]">
                    We could not submit your request just now. Please try again, or call +1 365 298 4540.
                  </p>
                )}

                <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs leading-snug text-ink-muted">
                    Your information stays with our staffing team. We never share requests with third parties.
                  </p>
                  <Button type="submit" size="lg" disabled={isSubmitting} className="shrink-0">
                    {isSubmitting ? 'Sending…' : 'Submit Request'}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}