import { Link } from 'react-router-dom'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'
import AboutPreview from '@/components/sections/AboutPreview'
import StatsSection from '@/components/sections/StatsSection'
import WhyMediline from '@/components/sections/WhyMediline'
import TeamGrid from '@/components/sections/TeamGrid'
import CTASection from '@/components/sections/CTASection'
import usePageMeta from '@/hooks/usePageMeta'
import useLeadStore from '@/store/useLeadStore'

export default function AboutPage() {
  usePageMeta(
    'About Mediline',
    'Meet the team and mission behind Mediline — a healthcare staffing partner built around the way care facilities actually work.',
  )
  const openForm = useLeadStore((s) => s.openForm)

  return (
    <>
      <PageHero
        variant="about"
        breadcrumbs={[{ label: 'About' }]}
        eyebrow="About Mediline"
        title={
          <>
            Experience, Competence, And A Deep Passion For{' '}
            <span className="text-med-green-light">Canadian Healthcare</span>
          </>
        }
        lede="We help long-term care homes, retirement residences, and hospitals fill gaps in scheduling with vetted staff — on a temporary, permanent, or contract basis."
      >
        <Button size="lg" variant="accent" onClick={() => openForm()}>
          Work With Us
          <ArrowRightIcon aria-hidden />
        </Button>
        <Button size="lg" variant="glass-light" asChild>
          <Link to="/services">Explore Services</Link>
        </Button>
      </PageHero>

      {/* Mission / vision / values */}
      <AboutPreview />

      {/* Track record */}
      <StatsSection />

      {/* What makes us different */}
      <WhyMediline />

      {/* Leadership grid with /team/:slug profiles */}
      <TeamGrid />

      <CTASection />
    </>
  )
}