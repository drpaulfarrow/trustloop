import type { CategorySlug } from './categories'

export type CompanySlug =
  | 'tollbit'
  | 'cloudflare'
  | 'fastly'
  | 'akamai'
  | 'dappier'
  | 'infactory'
  | 'redpine'
  | 'prorata'
  | 'vermillio'
  | 'microsoft'
  | 'iab-tech-lab'
  | 'prebid'

export type Company = {
  slug: CompanySlug
  name: string
  categorySlug: CategorySlug
  brief: string
  website?: string
  logo?: string
  priority?: number
}

export const companies: Company[] = [
  // CDN Partners (Gating, Enforcement, Telemetry)
  {
    slug: 'tollbit',
    name: 'Tollbit',
    categorySlug: 'dispute-resolution-policy-enforcement',
    brief:
      'Real-time licensing and policy enforcement at the edge; verifies crawler identity, declared purpose, and authentication before serving content.',
    website: 'https://tollbit.com',
    logo: '/logos/Tollbit.jpg',
    priority: 1,
  },
  {
    slug: 'cloudflare',
    name: 'Cloudflare',
    categorySlug: 'dispute-resolution-policy-enforcement',
    brief:
      'Programmable enforcement fabric—bot management, rate-limiting, AI-crawler controls, Workers, and high-fidelity logs.',
    website: 'https://cloudflare.com',
    logo: '/logos/Cloudflare.png',
    priority: 2,
  },
  {
    slug: 'fastly',
    name: 'Fastly',
    categorySlug: 'dispute-resolution-policy-enforcement',
    brief:
      'Edge cloud platform with Compute@Edge for programmable enforcement, bot management, and telemetry.',
    website: 'https://fastly.com',
    logo: '/logos/Fastly.png',
    priority: 2,
  },
  {
    slug: 'akamai',
    name: 'Akamai',
    categorySlug: 'dispute-resolution-policy-enforcement',
    brief:
      'Global CDN with advanced bot management, AI-crawler controls, and comprehensive access logging.',
    website: 'https://akamai.com',
    logo: '/logos/Akamai.png',
    priority: 2,
  },

  // Content Packaging & Tokenization
  {
    slug: 'dappier',
    name: 'Dappier',
    categorySlug: 'content-matching-attribution',
    brief:
      'Advanced web atomization; structured, semantically indexed units optimized for RAG and real-time agentic queries with metadata-rich outputs.',
    website: 'https://dappier.com',
    logo: '/logos/Dappier.png',
  },
  {
    slug: 'infactory',
    name: 'InFactory',
    categorySlug: 'content-matching-attribution',
    brief:
      'Multimodal packaging; converts video/audio into transcripts, scene-level segments, entities, and embeddings with provenance and confidence scoring.',
    website: 'https://infactory.ai',
    logo: '/logos/Infactory.jpg',
  },
  {
    slug: 'redpine',
    name: 'Redpine',
    categorySlug: 'content-matching-attribution',
    brief:
      'Gated/premium offline/academic content curation and semantic scoring; produces high-quality, rights-cleared indexes not available via crawling.',
    website: 'https://redpine.ai',
    logo: '/logos/Redpine.webp',
  },

  // Attribution, Provenance & Detection
  {
    slug: 'prorata',
    name: 'ProRata',
    categorySlug: 'usage-measurement',
    brief:
      'Answers/ads attribution linking outputs to contributing sources; supports monetization and audit with verifiable evidence.',
    website: 'https://prorata.ai',
    logo: '/logos/ProRata.png',
  },
  {
    slug: 'vermillio',
    name: 'Vermillio',
    categorySlug: 'usage-measurement',
    brief:
      'Watermarking and provenance tracking; enables model-use detection and license enforcement across AI systems.',
    website: 'https://vermillio.com',
    logo: '/logos/Vermillio.png',
  },

  // Audited Settlement
  {
    slug: 'microsoft',
    name: 'Microsoft PCM',
    categorySlug: 'audited-settlement',
    brief:
      'Publisher Content Marketplace providing audited settlement, transparent invoicing, routine reconciliation, and robust dispute resolution.',
    website: 'https://microsoft.com',
    logo: '/logos/Microsoft.png',
  },

  // Registration & Labeling / Standards
  {
    slug: 'iab-tech-lab',
    name: 'IAB Tech Lab',
    categorySlug: 'registration-labeling',
    brief:
      'Industry standards body developing specifications for digital advertising and content monetization ecosystems.',
    website: 'https://iabtechlab.com',
    logo: '/logos/IAB Tech Lab.png',
  },
  {
    slug: 'prebid',
    name: 'Prebid',
    categorySlug: 'registration-labeling',
    brief:
      'Open-source header bidding solution providing transparent, interoperable ad tech infrastructure.',
    website: 'https://prebid.org',
    logo: '/logos/Prebid.webp',
  },
]

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug)
}

export function getCompaniesForCategory(categorySlug: CategorySlug): Company[] {
  return companies.filter((c) => c.categorySlug === categorySlug)
}
