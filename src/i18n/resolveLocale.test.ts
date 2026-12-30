import { describe, expect, it } from 'vitest'
import { resolveInitialLocale } from '@/i18n/resolveLocale'

describe('resolveInitialLocale', () => {
  it('prefers a supported lng query param over storage and the browser', () => {
    expect(
      resolveInitialLocale({
        search: '?lng=es',
        storedLocale: 'en',
        navigatorLanguage: 'en-US',
      }),
    ).toBe('es')
  })

  it('uses a stored locale when the query param is missing or invalid', () => {
    expect(
      resolveInitialLocale({
        search: '?lng=fr',
        storedLocale: 'es',
        navigatorLanguage: 'en-US',
      }),
    ).toBe('es')
  })

  it('falls back to the browser language, then English', () => {
    expect(
      resolveInitialLocale({
        navigatorLanguage: 'es-MX',
      }),
    ).toBe('es')

    expect(
      resolveInitialLocale({
        navigatorLanguage: 'fr-FR',
      }),
    ).toBe('en')
  })
})
