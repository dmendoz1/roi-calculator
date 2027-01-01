import { mockCompanyProfiles } from '@/mocks/mockCompanyData'
import type { RoiCatalog } from '@/types/domain'

export const mockRoiCatalog: RoiCatalog = {
  industries: [
    {
      id: 'software',
      defaultHourlyRate: 75,
      manualHoursPerEmployeePerWeek: 6,
      legacyToolingPerEmployee: 1200,
      processIntensity: 1,
    },
    {
      id: 'healthcare',
      defaultHourlyRate: 55,
      manualHoursPerEmployeePerWeek: 5,
      legacyToolingPerEmployee: 900,
      processIntensity: 1.1,
    },
    {
      id: 'financialServices',
      defaultHourlyRate: 85,
      manualHoursPerEmployeePerWeek: 7,
      legacyToolingPerEmployee: 1800,
      processIntensity: 1.05,
    },
  ],
  sampleProfiles: mockCompanyProfiles,
  defaults: {
    timeReductionPercent: 25,
    adoptionRatePercent: 70,
    realizationRatePercent: 50,
    errorReductionPercent: 20,
    toolingConsolidationPercent: 30,
    includeProductivity: true,
    includeCostReduction: true,
    includeRiskAvoidance: true,
    licenseCostPerEmployee: 480,
    implementationCost: 75_000,
    horizonYears: 3,
  },
  categories: [
    { id: 'productivity' },
    { id: 'tooling' },
    { id: 'rework' },
    { id: 'coordination' },
  ],
  methodologyNoteKeys: [
    'methodology.productivity',
    'methodology.realization',
    'methodology.payback',
  ],
}
