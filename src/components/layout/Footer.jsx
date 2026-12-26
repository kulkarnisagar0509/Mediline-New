import { Link } from 'react-router-dom'
import { LinkedinIcon, FacebookIcon, InstagramIcon, TwitterIcon, PhoneIcon, MailIcon, MapPinIcon } from 'lucide-react'

const COLUMNS = [
  {
    heading: 'Company',
    links: [
      { label: 'About Mediline', to: '/about' },
      { label: 'Our Team', to: '/about#team' },
      { label: 'Services', to: '/services' },
      { label: 'Request Staff', to: '/contact' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Nursing Services', to: '/services/nursing-services' },
      { label: 'Personal Care', to: '/services/personal-care' },
      { label: '24/7 Care', to: '/services/24-7-care' },
      { label: 'Pharmacy Staffing', to: '/services/pharmacy-staffing' },
      { label: 'Pharmacy Assistant Staffing', to: '/services/pharmacy-assistant-staffing' },
      { label: 'Clinic & Lab Staffing', to: '/services/clinic-lab-staffing' },
      { label: 'Foot Care Nurses & CFCAs', to: '/services/foot-care' },
      { label: 'Dementia Care', to: '/services/dementia-care' },
      { label: 'View All Services →', to: '/services', emphasis: true },
    ],
  },
  {
    heading: 'Contact',
    contact: true,
    items: [
      { icon: 'phone', text: '+1 365 298 4540', href: 'tel:+13652984540' },
      { icon: 'mail', text: 'info@mediline.ca', href: 'mailto:info@mediline.ca' },
      { icon: 'map', text: 'Suite 97, Port North Bay, 222 Main Street East, North Bay, ON P1B 1B1' },
      { icon: 'map', text: '600 Matheson Blvd W, Unit 5, Mississauga, ON L5R 4B8' },
    ],
  },
]

const SOCIALS = [
  { icon: LinkedinIcon, label: 'LinkedIn' },
  { icon: FacebookIcon, label: 'Facebook' },
  { icon: InstagramIcon, label: 'Instagram' },
  { icon: TwitterIcon, label: 'X' },
]

export default function Footer() {
  return (
    <footer className="bg-[#16232f] text-white/65">
      <div className="mx-auto  px-4 pt-16 pb-10 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          <nav aria-label="About">
            <img
              src="/mediline-logo2.png"
              alt="Mediline Healthcare Solutions"
              className="h-10 w-auto"
            />
            <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed">
              Canada-wide healthcare staffing for long-term care homes, retirement residences,
              and hospitals. Vetted professionals, inspector-ready files, and shifts that
              never go unfilled.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/12 bg-white/5 transition-all duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white"
                >
                  <s.icon className="size-4.5" aria-hidden />
                </a>
              ))}
            </div>
          </nav>

          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h3 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
                {col.heading}
              </h3>
              {col.contact ? (
                <ul className="mt-5 space-y-3.5 text-[15px]">
                  {col.items.map((item) => (
                    <li key={item.text} className="flex items-start gap-2.5">
                      {item.icon === 'phone' && <PhoneIcon className="mt-1 size-4 shrink-0 text-med-green-light" aria-hidden />}
                      {item.icon === 'mail' && <MailIcon className="mt-1 size-4 shrink-0 text-med-green-light" aria-hidden />}
                      {item.icon === 'map' && <MapPinIcon className="mt-1 size-4 shrink-0 text-med-green-light" aria-hidden />}
                      {item.href ? (
                        <a href={item.href} className="transition-colors hover:text-white">{item.text}</a>
                      ) : (
                        <span>{item.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className={
                          link.emphasis
                            ? 'text-[15px] font-semibold text-med-green-light transition-colors duration-200 hover:text-white'
                            : 'text-[15px] transition-colors duration-200 hover:text-white'
                        }
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </nav>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">Stay informed about care</h3>
              <p className="mt-1.5 max-w-[48ch] text-sm leading-relaxed text-white/60">
                Health tips, care guides, and updates delivered to your inbox. No spam, ever.
              </p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex w-full gap-2.5 sm:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                className="h-11 w-full rounded-full border border-white/15 bg-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none focus:ring-[3px] focus:ring-white/15 sm:w-64"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-full bg-med-green px-5 text-sm font-semibold text-ink shadow-[0_1px_2px_rgba(77,170,26,0.3),0_6px_20px_rgba(77,170,26,0.2)] transition-colors hover:bg-[#5fbf23] active:translate-y-[1px]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-7 text-[13px] sm:flex-row sm:items-center">
          <p>&copy; 2026 Mediline Healthcare Solutions Inc. All rights reserved.</p>
          <p className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-white">Privacy</a>
            <a href="#top" className="transition-colors hover:text-white">Terms</a>
            <a href="#top" className="transition-colors hover:text-white">Accessibility</a>
          </p>
        </div>
      </div>
    </footer>
  )
}