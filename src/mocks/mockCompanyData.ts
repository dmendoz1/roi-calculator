import type { CompanyProfile } from '@/types/domain'

export const mockCompanyProfiles: CompanyProfile[] = [
  {
    id: 'northwind-software',
    nameKey: 'catalog.profiles.northwindSoftware',
    employeeCount: 1000,
    annualRevenue: 250_000_000,
    industryId: 'software',
    businessUnitCount: 6,
  },
  {
    id: 'harbor-health',
    nameKey: 'catalog.profiles.harborHealth',
    employeeCount: 2500,
    annualRevenue: 480_000_000,
    industryId: 'healthcare',
    businessUnitCount: 8,
  },
  {
    id: 'meridian-capital',
    nameKey: 'catalog.profiles.meridianCapital',
    employeeCount: 800,
    annualRevenue: 190_000_000,
    industryId: 'financialServices',
    businessUnitCount: 4,
  },
]
