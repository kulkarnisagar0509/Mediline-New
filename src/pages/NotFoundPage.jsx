import { Link } from 'react-router-dom'
import { ArrowLeftIcon, CompassIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import usePageMeta from '@/hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Page Not Found')

  return (
    <section className="flex min-h-[76dvh] items-center justify-center bg-[#f0f6fb] px-4 py-24">
      <div className="text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-white shadow-card">
          <CompassIcon className="size-10 text-med-blue" aria-hidden />
        </div>
        <p className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.18em] text-med-blue">
          404 — Page not found
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-heading">
          That page took a sick day
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-body">
          The page you're looking for doesn't exist or has moved. Let's get you back to
          somewhere useful.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Button size="lg" asChild>
            <Link to="/">
              <ArrowLeftIcon aria-hidden />
              Back to Home
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}