import { z } from 'zod'
import { COST_CATEGORY_IDS, INDUSTRY_IDS } from '@/types/domain'

const percentSchema = z.number().min(0).max(100)
const positiveNumberSchema = z.number().positive()
const positiveIntSchema = z.number().int().positive()

export const industryIdSchema = z.enum(INDUSTRY_IDS)
export const costCategoryIdSchema = z.enum(COST_CATEGORY_IDS)

export const industryBenchmarkSchema = z.strictObject({
  id: industryIdSchema,
  defaultHourlyRate: positiveNumberSchema,
  manualHoursPerEmployeePerWeek: z.number().nonnegative(),
  legacyToolingPerEmployee: z.number().nonnegative(),
  processIntensity: z.number().min(0.8).max(1.2),
})

export const companyProfileSchema = z.strictObject({
  id: z.string().min(1),
  nameKey: z.string().min(1),
  employeeCount: positiveIntSchema,
  annualRevenue: positiveNumberSchema,
  industryId: industryIdSchema,
  businessUnitCount: positiveIntSchema,
})

export const assumptionDefaultsSchema = z.strictObject({
  timeReductionPercent: z.number().min(5).max(40),
  adoptionRatePercent: z.number().min(20).max(100),
  realizationRatePercent: percentSchema,
  errorReductionPercent: percentSchema,
  toolingConsolidationPercent: percentSchema,
  includeProductivity: z.boolean(),
  includeCostReduction: z.boolean(),
  includeRiskAvoidance: z.boolean(),
  licenseCostPerEmployee: positiveNumberSchema,
  implementationCost: positiveNumberSchema,
  horizonYears: z.number().int().min(1).max(5),
})

export const costCategorySchema = z.strictObject({
  id: costCategoryIdSchema,
})

export const roiCatalogSchema = z.strictObject({
  industries: z.array(industryBenchmarkSchema).min(1),
  sampleProfiles: z.array(companyProfileSchema).min(1),
  defaults: assumptionDefaultsSchema,
  categories: z.array(costCategorySchema).min(1),
  methodologyNoteKeys: z.array(z.string().min(1)).min(1),
})
