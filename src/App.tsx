import { Calculator } from 'lucide-react'

function App() {
  return (
    <div className="min-h-svh bg-canvas text-ink">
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

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="max-w-2xl text-base text-muted">
          Estimate the financial value of adopting the Northstar platform. Enter
          company details and assumptions to see projected savings, ROI, and
          payback.
        </p>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Illustrative estimates only. These figures are for demonstration and
          are not financial advice.
        </p>

        <section
          aria-labelledby="calculator-shell-heading"
          className="mt-8 grid gap-4 lg:grid-cols-2"
        >
          <h2 id="calculator-shell-heading" className="sr-only">
            Calculator workspace
          </h2>
          <article className="rounded-xl border border-line bg-surface p-5 shadow-sm">
            <h3 className="text-base font-semibold">Company inputs</h3>
            <p className="mt-2 text-sm text-muted">
              Profile and assumption controls will appear here.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-surface p-5 shadow-sm">
            <h3 className="text-base font-semibold">Projected value</h3>
            <p className="mt-2 text-sm text-muted">
              Live ROI results and charts will appear here.
            </p>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
