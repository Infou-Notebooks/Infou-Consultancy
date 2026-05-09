export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'quote-1',
    quote:
      'We cut our scheme discovery time from three weeks to two days while staying compliant.',
    name: 'Ayesha Khan',
    role: 'Finance Lead, Horizon Mobility',
  },
  {
    id: 'quote-2',
    quote:
      'The AI recommendations matched our export profile better than any manual shortlist.',
    name: 'Rohit Mehra',
    role: 'Founder, SlateWorks',
  },
]
