import { useTranslation } from 'react-i18next'

export function CalculatorPage() {
  const { t } = useTranslation()

  return (
    <>
      <p className="max-w-2xl text-base text-muted">{t('intro')}</p>
      <p className="mt-3 max-w-2xl text-sm text-muted">{t('disclaimer')}</p>

      <section
        aria-labelledby="calculator-shell-heading"
        className="mt-8 grid gap-4 lg:grid-cols-2"
      >
        <h2 id="calculator-shell-heading" className="sr-only">
          {t('workspace')}
        </h2>
        <article className="rounded-xl border border-line bg-surface p-5 shadow-sm">
          <h3 className="text-base font-semibold">{t('inputsTitle')}</h3>
          <p className="mt-2 text-sm text-muted">{t('inputsPlaceholder')}</p>
        </article>
        <article className="rounded-xl border border-line bg-surface p-5 shadow-sm">
          <h3 className="text-base font-semibold">{t('resultsTitle')}</h3>
          <p className="mt-2 text-sm text-muted">{t('resultsPlaceholder')}</p>
        </article>
      </section>
    </>
  )
}
