import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/shared/ScrollToTop'
import Hero from '@/components/sections/Hero'
import HeroTrustStrip from '@/components/sections/HeroTrustStrip'
import AboutPreview from '@/components/sections/AboutPreview'
import ServicesOverview from '@/components/sections/ServicesOverview'
import WhyChoose from '@/components/sections/WhyChoose'
import HowItWorks from '@/components/sections/HowItWorks'
import QualityTrust from '@/components/sections/QualityTrust'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTASection from '@/components/sections/CTASection'
import LeadForm from '@/components/sections/LeadForm'
import AboutPage from '@/pages/AboutPage'
import ServicesPage from '@/pages/ServicesPage'
import ServiceDetailPage from '@/pages/ServiceDetailPage'
import ContactPage from '@/pages/ContactPage'
import TeamMemberPage from '@/pages/TeamMemberPage'
import NotFoundPage from '@/pages/NotFoundPage'
import LeadFormModal from '@/components/shared/LeadFormModal'

function HomePage() {
  return (
    <>
      <Hero />
      <HeroTrustStrip />
      <AboutPreview />
      <ServicesOverview />
      <WhyChoose />
      <HowItWorks />
      <QualityTrust />
      <Testimonials />
      <FAQ />
      <CTASection />
      <LeadForm />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/team/:slug" element={<TeamMemberPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <LeadFormModal />
      <ScrollToTop />
    </BrowserRouter>
  )
}