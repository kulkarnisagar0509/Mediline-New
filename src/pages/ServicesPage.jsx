import { Link } from 'react-router-dom'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'
import ServicesGrid from '@/components/sections/ServicesGrid'
import Compliance from '@/components/sections/Compliance'
import CTASection from '@/components/sections/CTASection'
import usePageMeta from '@/hooks/usePageMeta'
import useLeadStore from '@/store/useLeadStore'

export default function ServicesPage() {
  usePageMeta(
    'Healthcare Services & Staffing',
    'Explore Mediline\'s full range of care services — nursing, personal support, medication management, palliative care and more — delivered by vetted professionals.',
  )
  const openForm = useLeadStore((s) => s.openForm)

  return (
    <>
      <PageHero
        variant="services"
        breadcrumbs={[{ label: 'Services' }]}
        eyebrow="Our Services"
        title={
          <>
            Care Services And Staffing,{' '}
            <span className="text-med-green-light">Everything Under One Roof</span>
          </>
        }
        lede="From daily living support to specialized nursing, every service is delivered by credential-checked professionals — for single shifts, contract blocks, or permanent placement."
      >
        <Button size="lg" variant="accent" onClick={() => openForm()}>
          Request Staff
          <ArrowRightIcon aria-hidden />
        </Button>
        <Button size="lg" variant="glass-light" asChild>
          <Link to="/contact">Talk To Our Team</Link>
        </Button>
      </PageHero>

      {/* Full 9-service catalog */}
      <ServicesGrid />

      {/* Compliance / vetting proof */}
      <Compliance />

      <CTASection />
    </>
  )
}