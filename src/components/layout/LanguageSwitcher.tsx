import { useTranslation } from 'react-i18next'
import { Select } from '@/components/ui/Select'
import { changeAppLanguage } from '@/i18n'
import {
  isSupportedLocale,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from '@/i18n/resolveLocale'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const currentLocale: SupportedLocale = isSupportedLocale(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : 'en'

  return (
    <label className="ml-auto flex shrink-0 items-center gap-2 text-sm text-muted">
      <span>{t('language.label')}</span>
      <Select
        compact
        className="w-auto"
        value={currentLocale}
        onChange={(event) => {
          const nextLocale = event.target.value

          if (isSupportedLocale(nextLocale)) {
            void changeAppLanguage(nextLocale)
          }
        }}
      >
        {SUPPORTED_LOCALES.map((locale) => (
          <option key={locale} value={locale}>
            {t(`language.${locale}`)}
          </option>
        ))}
      </Select>
    </label>
  )
}
