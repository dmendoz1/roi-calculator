export const SUPPORTED_LOCALES = ['en', 'es'] as const

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

export const LOCALE_STORAGE_KEY = 'northstar.lng'

export function isSupportedLocale(
  value: string | null | undefined,
): value is SupportedLocale {
  return value === 'en' || value === 'es'
}

type ResolveLocaleInput = {
  search?: string
  storedLocale?: string | null
  navigatorLanguage?: string
}

export function resolveInitialLocale({
  search = '',
  storedLocale = null,
  navigatorLanguage = '',
}: ResolveLocaleInput): SupportedLocale {
  const queryLocale = new URLSearchParams(search).get('lng')

  if (isSupportedLocale(queryLocale)) {
    return queryLocale
  }

  if (isSupportedLocale(storedLocale)) {
    return storedLocale
  }

  const normalizedNavigatorLanguage = navigatorLanguage.toLowerCase()

  if (normalizedNavigatorLanguage.startsWith('es')) {
    return 'es'
  }

  if (normalizedNavigatorLanguage.startsWith('en')) {
    return 'en'
  }

  return 'en'
}
