import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enCommon from '@/i18n/locales/en/common.json'
import esCommon from '@/i18n/locales/es/common.json'
import {
  LOCALE_STORAGE_KEY,
  resolveInitialLocale,
  type SupportedLocale,
} from '@/i18n/resolveLocale'

function readStoredLocale(): string | null {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

function persistLocale(locale: SupportedLocale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Ignore storage failures in private browsing or blocked storage.
  }
}

function syncDocumentLanguage(locale: SupportedLocale) {
  document.documentElement.lang = locale
  document.title = i18n.t('appTitle')
}

function syncUrlLanguage(locale: SupportedLocale) {
  const url = new URL(window.location.href)
  url.searchParams.set('lng', locale)
  window.history.replaceState(window.history.state, '', url)
}

const initialLocale = resolveInitialLocale({
  search: window.location.search,
  storedLocale: readStoredLocale(),
  navigatorLanguage: window.navigator.language,
})

void i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { common: enCommon },
      es: { common: esCommon },
    },
    lng: initialLocale,
    fallbackLng: 'en',
    supportedLngs: ['en', 'es'],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
  })
  .then(() => {
    syncDocumentLanguage(initialLocale)
  })

export async function changeAppLanguage(locale: SupportedLocale) {
  await i18n.changeLanguage(locale)
  persistLocale(locale)
  syncDocumentLanguage(locale)
  syncUrlLanguage(locale)
}

export default i18n
