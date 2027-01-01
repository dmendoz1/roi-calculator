import { describe, expect, it } from 'vitest'
import { mockRoiCatalog } from '@/mocks/mockRoiData'
import { roiCatalogSchema } from '@/services/catalog.schema'

describe('roiCatalogSchema', () => {
  it('accepts the mock catalog payload', () => {
    const result = roiCatalogSchema.safeParse(mockRoiCatalog)

    expect(result.success).toBe(true)
  })

  it('rejects a payload that uses English labels instead of industry IDs', () => {
    const result = roiCatalogSchema.safeParse({
      ...mockRoiCatalog,
      industries: [
        {
          ...mockRoiCatalog.industries[0],
          id: 'Software',
        },
      ],
    })

    expect(result.success).toBe(false)
  })

  it('rejects a missing required field', () => {
    const { defaults: _defaults, ...payloadWithoutDefaults } = mockRoiCatalog
    const result = roiCatalogSchema.safeParse(payloadWithoutDefaults)

    expect(result.success).toBe(false)
  })

  it('rejects process intensity outside the illustrative range', () => {
    const result = roiCatalogSchema.safeParse({
      ...mockRoiCatalog,
      industries: [
        {
          ...mockRoiCatalog.industries[0],
          processIntensity: 1.5,
        },
      ],
    })

    expect(result.success).toBe(false)
  })

  it('rejects string numbers instead of coercing them', () => {
    const result = roiCatalogSchema.safeParse({
      ...mockRoiCatalog,
      sampleProfiles: [
        {
          ...mockRoiCatalog.sampleProfiles[0],
          employeeCount: '1000',
        },
      ],
    })

    expect(result.success).toBe(false)
  })

  it('rejects unexpected extra fields', () => {
    const result = roiCatalogSchema.safeParse({
      ...mockRoiCatalog,
      industries: [
        {
          ...mockRoiCatalog.industries[0],
          label: 'Software',
        },
      ],
    })

    expect(result.success).toBe(false)
  })
})
