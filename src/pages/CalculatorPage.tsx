export function CalculatorPage() {
  return (
    <>
      <p className="max-w-2xl text-base text-muted">
        Estimate the financial value of adopting the Northstar platform. Enter
        company details and assumptions to see projected savings, ROI, and
        payback.
      </p>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Illustrative estimates only. These figures are for demonstration and are
        not financial advice.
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
    </>
  )
}
