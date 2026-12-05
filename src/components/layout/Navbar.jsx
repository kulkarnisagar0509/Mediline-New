import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MenuIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useLeadStore from '@/store/useLeadStore'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const openForm = useLeadStore((s) => s.openForm)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        scrolled || open
          ? 'border-b border-line/60 bg-white/92 shadow-[0_1px_16px_rgba(31,45,61,0.06)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16  items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 lg:h-[72px]"
      >
        <Link to="/" className="relative flex shrink-0 items-center" aria-label="Mediline home">
          <img
            src="/mediline-logo.png"
            alt="Mediline Healthcare Solutions"
            className={`h-16 w-auto sm:h-20 transition-opacity duration-500 ${
              scrolled || open ? 'opacity-100' : 'opacity-0'
            } absolute left-0 top-0`}
          />
          <img
            src="/mediline-logo2.png"
            alt="Mediline Healthcare Solutions"
            className={`h-16 w-auto sm:h-20 transition-opacity duration-500 ${
              scrolled || open ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`group relative rounded-full px-4 py-2 text-[15px] font-medium transition-all duration-300 ${
                  scrolled ? 'text-body hover:text-heading' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {/* Animated underline */}
                <span
                  className={`absolute bottom-0.5 left-1/2 h-[2px] rounded-full bg-med-green transition-all duration-300 ease-out group-hover:w-5/6 group-hover:left-[8%] ${
                    scrolled ? 'w-0' : 'w-0 bg-white/60'
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Button
            size="default"
            variant="accent"
            onClick={() => openForm()}
            className="group shadow-[0_1px_2px_rgba(77,170,26,0.3),0_6px_20px_rgba(77,170,26,0.2)] transition-all duration-300 hover:shadow-[0_2px_6px_rgba(77,170,26,0.4),0_10px_30px_rgba(77,170,26,0.25)] active:scale-[0.97]"
          >
            Book Consultation
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`inline-flex size-10 items-center justify-center rounded-full transition-all duration-300 lg:hidden ${
            scrolled || open ? 'text-heading hover:bg-[#eef5fb]' : 'text-white hover:bg-white/10'
          }`}
        >
          {open ? <XIcon className="size-5" aria-hidden /> : <MenuIcon className="size-5" aria-hidden />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-white/95 px-4 pt-2 pb-6 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-heading transition-colors duration-200 hover:bg-[#eef5fb]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2.5 px-1 pt-2">
            <Button onClick={() => { setOpen(false); openForm() }}>Book Consultation</Button>
          </div>
        </div>
      )}
    </header>
  )
}