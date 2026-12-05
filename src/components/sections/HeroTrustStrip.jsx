import { useRef } from 'react'
import { ShieldCheckIcon, ClipboardListIcon, MapPinnedIcon, ClockIcon } from 'lucide-react'
import { gsap, useGSAP, EASE } from '@/lib/gsap'

const TRUST_ITEMS = [
  { icon: ShieldCheckIcon, text: 'Vetted, Credential-Checked Staff' },
  { icon: ClipboardListIcon, text: 'Compliance-Verified Files' },
  { icon: MapPinnedIcon, text: 'Nationwide Coverage' },
  { icon: ClockIcon, text: 'Rapid Shift Fulfillment' },
]

export default function HeroTrustStrip() {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      gsap.from('[data-trust-item]', {
        immediateRender: false,
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: rootRef.current, start: 'top 85%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      aria-label="Trust indicators"
      className="relative -mt-1 border-b border-line bg-white py-7 lg:py-9"
    >
      <div className="mx-auto   px-4 sm:px-6 lg:px-10">
        <ul className="grid grid-cols-2 gap-y-4 gap-x-8 sm:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item.text}
              data-trust-item
              className="flex items-center gap-3"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eef5fb]">
                <item.icon className="size-5 text-med-blue" aria-hidden />
              </span>
              <span className="text-sm font-semibold text-heading sm:text-[15px]">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}