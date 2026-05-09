export interface Feature {
  id: string
  title: string
  text: string
}

export const features: Feature[] = [
  {
    id: 'accuracy',
    title: 'Eligibility accuracy',
    text: 'Precision matching based on revenue, sector, and compliance rules.',
  },
  {
    id: 'compliance',
    title: 'Enterprise compliance',
    text: 'Audit-friendly logs, versioned scheme criteria, and traceability.',
  },
  {
    id: 'speed',
    title: 'Rapid discovery',
    text: 'Shortlist options in minutes, not weeks of manual research.',
  },
  {
    id: 'documents',
    title: 'Document readiness',
    text: 'Auto-generated checklists and downloadable templates.',
  },
  {
    id: 'advisory',
    title: 'Advisor-ready briefs',
    text: 'Shareable summaries for incubators and corporate partners.',
  },
  {
    id: 'coverage',
    title: 'Pan-India coverage',
    text: 'State, central, and private schemes mapped in one library.',
  },
]
