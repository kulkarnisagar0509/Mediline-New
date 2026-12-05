import { useRef } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRightIcon, CheckIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'
import SectionHeader from '@/components/shared/SectionHeader'
import useLeadStore from '@/store/useLeadStore'

const CATEGORIES = [
  {
    id: 'rn',
    label: 'RN Staffing',
    role: 'Registered Nurses',
    body: 'Critical care, gerontology and general practice RNs available for single shifts, contract blocks or permanent placement.',
    points: ['CNO registration verified', 'Acuity-matched assignments', 'Medication administration certified'],
    stat: { value: '2h 14m', label: 'average time to fill an RN shift' },
    seed: 'mediline-rn-nurse',
  },
  {
    id: 'rpn',
    label: 'RPN Staffing',
    role: 'Registered Practical Nurses',
    body: 'RPNs who step confidently into long-term care, retirement and community settings, with medication and wound care competencies.',
    points: ['RPNAO-aligned competency checks', 'Long-term care experience prioritized', 'Shift flexibility across all three sittings'],
    stat: { value: '1,400+', label: 'active RPN professionals on roster' },
    seed: 'mediline-rpn-nurse',
  },
  {
    id: 'psw',
    label: 'PSW Staffing',
    role: 'Personal Support Workers',
    body: 'Dependable, compassion-first PSWs for daily living support in long-term care, retirement and home settings.',
    points: ['Registry screening completed', 'Gentle-care and dementia training', 'Vaccination records on file'],
    stat: { value: '3,800+', label: 'PSW shifts covered every month' },
    seed: 'mediline-psw-caregiver',
  },
  {
    id: 'rsw',
    label: 'RSW Staffing',
    role: 'Registered Social Workers',
    body: 'Social workers supporting residents, families and care teams through transitions, psychosocial care and discharge planning.',
    points: ['OCSWSSW standing confirmed', 'Counselling and family liaison experience', 'Interdisciplinary team integration'],
    stat: { value: '24-72h', label: 'typical matching window' },
    seed: 'mediline-rsw-social',
  },
  {
    id: 'dietary',
    label: 'Dietary Aides',
    role: 'Dietary Aides',
    body: 'Trained food service staff who keep nutrition service running safely, from therapeutic diets to high-volume service windows.',
    points: ['Food Handler certified', 'Therapeutic diet training', 'Infection prevention protocols'],
    stat: { value: '100%', label: 'food safety credentials on file' },
    seed: 'mediline-dietary-kitchen',
  },
  {
    id: 'housekeeping',
    label: 'Housekeeping',
    role: 'Housekeeping Staff',
    body: 'Environmental services staff trained in healthcare-grade cleaning, outbreak protocols and resident-centred service.',
    points: ['IPAC-aligned practices', 'Outbreak response experience', 'WHMIS 2015 certified'],
    stat: { value: '24/7', label: 'environmental services coverage' },
    seed: 'mediline-housekeeping',
  },
]

export default function StaffingCategories() {
  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const openForm = useLeadStore((s) => s.openForm)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced || !panelRef.current) return
      gsap.from('[data-tab-panel] > *', { immediateRender: false,
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: EASE.out,
      })
    },
    { scope: rootRef, dependencies: [], revertOnUpdate: false },
  )

  // Content-in panel on each tab change (single GSAP tween, scoped)
  const handleTabChange = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !panelRef.current) return
    gsap.fromTo(
      panelRef.current.querySelectorAll('[data-tab-panel] > *'),
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: EASE.out, overwrite: 'auto' },
    )
  }

  return (
    <section
      ref={rootRef}
      id="staffing-categories"
      aria-labelledby="categories-heading"
      className="border-y border-line bg-white py-24 lg:py-32"
    >
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <SectionHeader
          title="The right professional for every unit"
          body="From registered nursing to environmental services, request exactly the skill mix your facility needs."
        />

        <Tabs
          defaultValue={CATEGORIES[0].id}
          onValueChange={handleTabChange}
          className="mt-12"
        >
          <TabsList
            aria-label="Staffing categories"
            className="flex flex-wrap gap-2 rounded-full border border-line bg-soft-white p-1.5 sm:inline-flex"
          >
            {CATEGORIES.map((c) => (
              <TabsTrigger
                key={c.id}
                value={c.id}
                className="h-10 cursor-pointer rounded-full px-4 text-sm font-semibold text-body transition-colors data-[state=active]:bg-med-blue data-[state=active]:text-white data-[state=active]:shadow-[0_4px_14px_rgba(0,104,181,0.25)] hover:text-heading data-[state=active]:hover:text-white"
              >
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div ref={panelRef} className="mt-10">
            {CATEGORIES.map((c) => (
              <TabsContent key={c.id} value={c.id} className="focus-visible:outline-none">
                <div
                  data-tab-panel
                  className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-14"
                >
                  <div>
                    <p className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-med-green-dark">
                      {c.role}
                    </p>
                    <h3 className="mt-3 font-display text-2xl leading-snug font-semibold text-heading lg:text-[1.7rem]">
                      {c.body}
                    </h3>
                    <ul className="mt-7 space-y-3.5">
                      {c.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-[15px] text-body">
                          <span className="mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full bg-[#eaf7dd]">
                            <CheckIcon className="size-3.5 text-med-green-dark" aria-hidden />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                      <Button onClick={() => openForm(c.label)}>
                        Request {c.label.replace(' Staffing', '')}
                        <ArrowRightIcon aria-hidden />
                      </Button>
                      <Badge variant="outline">{c.stat.value} · {c.stat.label}</Badge>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="overflow-hidden rounded-2xl border border-line shadow-card">
                      {/* TODO: replace with real role photography, 1200x900 */}
                      <img
                        src={`https://picsum.photos/seed/${c.seed}/1200/900`}
                        alt={`${c.role} supported by Mediline`}
                        width="1200"
                        height="900"
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-[linear-gradient(180deg,rgba(0,75,141,0.28)_0%,rgba(0,104,181,0.1)_60%,rgba(0,58,110,0.4)_100%)] mix-blend-multiply"
                      />
                    </div>
                    <div className="glass-panel absolute -bottom-6 left-6 rounded-xl px-5 py-4">
                      <p className="font-display text-2xl font-bold text-med-blue">{c.stat.value}</p>
                      <p className="mt-0.5 max-w-[22ch] text-xs leading-snug text-body">{c.stat.label}</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  )
}