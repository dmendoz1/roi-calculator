export const INDUSTRY_IDS = [
  'software',
  'healthcare',
  'financialServices',
] as const

export const COST_CATEGORY_IDS = [
  'productivity',
  'tooling',
  'rework',
  'coordination',
] as const

export type IndustryId = (typeof INDUSTRY_IDS)[number]
export type CostCategoryId = (typeof COST_CATEGORY_IDS)[number]

export type IndustryBenchmark = {
  id: IndustryId
  defaultHourlyRate: number
  manualHoursPerEmployeePerWeek: number
  legacyToolingPerEmployee: number
  processIntensity: number
}

export type CompanyProfile = {
  id: string
  nameKey: string
  employeeCount: number
  annualRevenue: number
  industryId: IndustryId
  businessUnitCount: number
}

export type AssumptionDefaults = {
  timeReductionPercent: number
  adoptionRatePercent: number
  realizationRatePercent: number
  errorReductionPercent: number
  toolingConsolidationPercent: number
  includeProductivity: boolean
  includeCostReduction: boolean
  includeRiskAvoidance: boolean
  licenseCostPerEmployee: number
  implementationCost: number
  horizonYears: number
}

export type CostCategory = {
  id: CostCategoryId
}

export type RoiCatalog = {
  industries: IndustryBenchmark[]
  sampleProfiles: CompanyProfile[]
  defaults: AssumptionDefaults
  categories: CostCategory[]
  methodologyNoteKeys: string[]
}
