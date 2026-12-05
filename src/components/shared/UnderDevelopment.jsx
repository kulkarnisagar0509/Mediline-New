export default function UnderDevelopment({ title }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#eef5fb]">
          <svg className="size-8 text-med-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-heading">{title}</h1>
        <p className="mt-4 max-w-md mx-auto text-lg text-body">
          This page is currently under development. We're working hard to bring you the best experience possible.
        </p>
        <a
          href="#top"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-med-blue px-6 py-3 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,104,181,0.25),0_6px_20px_rgba(0,104,181,0.18)] transition-all duration-200 hover:bg-med-blue-dark"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  )
}