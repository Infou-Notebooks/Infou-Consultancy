export interface HowItWorksStep {
  id: string
  title: string
  text: string
}

export const howItWorks: HowItWorksStep[] = [
  {
    id: 'profile',
    title: 'Share your profile',
    text: 'Capture sector, size, location, and intent in 2 minutes.',
  },
  {
    id: 'match',
    title: 'AI matches schemes',
    text: 'Eligibility scoring across 130+ government and private programs.',
  },
  {
    id: 'apply',
    title: 'Apply with confidence',
    text: 'Get document checklists and submission-ready guidance.',
  },
]
