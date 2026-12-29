import { Calculator } from 'lucide-react'

export function PageHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
        <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <Calculator aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="text-sm font-medium tracking-wide text-accent uppercase">
            Northstar
          </p>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Northstar Value Calculator
          </h1>
        </div>
      </div>
    </header>
  )
}
