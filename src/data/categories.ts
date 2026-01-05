export type CategorySlug =
  | 'content-matching-attribution'
  | 'usage-measurement'
  | 'audited-settlement'
  | 'dispute-resolution-policy-enforcement'
  | 'publisher-confidence'
  | 'registration-labeling'

export type Category = {
  slug: CategorySlug
  label: string
  description: string
}

export const categories: Category[] = [
  {
    slug: 'content-matching-attribution',
    label: 'Content matching & attribution',
    description:
      'Ensuring the right content is delivered to the right users, with proper recognition and compensation for providers. This includes content packaging, atomization, and transformation of information (web pages, documents, audio, video, and premium archives) into structured, machine-readable formats suitable for AI systems.',
  },
  {
    slug: 'usage-measurement',
    label: 'Usage measurement',
    description:
      'Precise tracking of content flows and participant actions for accountability. Attribution and provenance provide evidence for compliant usage and quantify contributions to answers, feeding settlement and dispute resolution with verifiable evidence.',
  },
  {
    slug: 'audited-settlement',
    label: 'Audited settlement',
    description:
      'Transparent, verifiable processes for financial transactions and dispute resolution. PCM ties access logs (metered usage) with attribution (contribution to specific answers) and visibility analytics (appearance and reach) to enable transparent invoicing, routine reconciliation, and robust dispute resolution.',
  },
  {
    slug: 'dispute-resolution-policy-enforcement',
    label: 'Dispute resolution & policy enforcement',
    description:
      'Mechanisms to ensure all parties adhere to agreed standards and licensing terms. This stage ensures that content access aligns with publisher-defined licensing terms and that participants are identified and governed at the earliest point of contact.',
  },
  {
    slug: 'publisher-confidence',
    label: 'Publisher confidence',
    description:
      'Measures that give content providers assurance their rights and interests are protected. Beyond enforcement, publishers need proof of value and reach. Visibility analytics inform pricing, validate ROI, and strengthen brand confidence.',
  },
  {
    slug: 'registration-labeling',
    label: 'Registration & labeling',
    description:
      'Rigorous onboarding and clear identification of all ecosystem participants and content. This includes rights clearance, ownership verification, and deal orchestration to reduce friction and support downstream licensing and enforcement.',
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
