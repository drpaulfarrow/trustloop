import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { getCategoryBySlug } from '@/data/categories'
import { getCompanyBySlug } from '@/data/companies'
import { readCompanyMarkdown } from '@/lib/markdown'

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function CompanyPage({ params }: PageProps) {
  const { slug } = await params
  const company = getCompanyBySlug(slug)
  if (!company) notFound()

  const category = getCategoryBySlug(company.categorySlug)
  const markdown = await readCompanyMarkdown(company.slug)

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            {company.logo ? (
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-black/[.06] bg-white p-2 dark:border-white/[.1] dark:bg-zinc-900">
                <Image
                  src={company.logo}
                  alt={`${company.name} logo`}
                  fill
                  className="object-contain p-1"
                />
              </div>
            ) : null}
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{company.name}</h1>
              <p className="mt-2 max-w-3xl text-zinc-600 dark:text-zinc-400">{company.brief}</p>
              {company.website ? (
                <p className="mt-2 text-sm">
                  <a
                    className="text-blue-600 hover:underline dark:text-blue-400"
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {company.website}
                  </a>
                </p>
              ) : null}
              {category ? (
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Category:{' '}
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {category.label}
                  </Link>
                </p>
              ) : null}
            </div>
          </div>

          <Link href="/" className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
            Back to Trust Loop
          </Link>
        </div>

        <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-zinc-950">
          <div className="prose prose-zinc max-w-none dark:prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
          </div>

          <p className="mt-6 text-xs text-zinc-500 dark:text-zinc-400">
            Notes source: <span className="font-mono">content/companies/{company.slug}.md</span>
          </p>
        </section>
      </main>
    </div>
  )
}
