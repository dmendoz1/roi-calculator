import { Calculator } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'

export function PageHeader() {
  const { t } = useTranslation()

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-4 sm:px-6">
        <span className="flex size-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <Calculator aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium tracking-wide text-accent uppercase">
            {t('brand')}
          </p>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {t('appTitle')}
          </h1>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
