export interface SchemeCategory {
  id: string
  title: string
  amount: string
  eligibility: string
}

export const schemeCategories: SchemeCategory[] = [
  {
    id: 'msme-credit',
    title: 'MSME Credit',
    amount: 'Up to Rs 50L',
    eligibility: 'Registered MSMEs with 2+ years filings',
  },
  {
    id: 'innovation-grants',
    title: 'Innovation Grants',
    amount: 'Rs 25L to Rs 2Cr',
    eligibility: 'Tech-enabled products with IP potential',
  },
  {
    id: 'export-boost',
    title: 'Export Incentives',
    amount: 'Up to Rs 1Cr',
    eligibility: 'Businesses with active IEC and invoices',
  },
  {
    id: 'women-led',
    title: 'Women-Led Funding',
    amount: 'Up to Rs 75L',
    eligibility: '51 percent women ownership or leadership',
  },
  {
    id: 'green-growth',
    title: 'Green Growth',
    amount: 'Up to Rs 3Cr',
    eligibility: 'Clean energy, circular economy, or ESG focus',
  },
  {
    id: 'agri-tech',
    title: 'Agri-Tech Support',
    amount: 'Up to Rs 1.5Cr',
    eligibility: 'Agriculture value chain innovation',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing Upgrade',
    amount: 'Up to Rs 5Cr',
    eligibility: 'Capex and productivity improvement projects',
  },
  {
    id: 'research-dev',
    title: 'Research and R&D',
    amount: 'Up to Rs 2.5Cr',
    eligibility: 'Academic or industry R&D partnerships',
  },
]
