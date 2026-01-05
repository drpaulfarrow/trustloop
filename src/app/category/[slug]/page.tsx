import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getCategoryBySlug } from '@/data/categories'
import { getCompaniesForCategory } from '@/data/companies'

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) notFound()

  const companies = getCompaniesForCategory(category.slug)

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{category.label}</h1>
            <p className="mt-2 max-w-3xl text-zinc-600 dark:text-zinc-400">{category.description}</p>
          </div>
          <Link
            href="/"
            className="flex-shrink-0 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Back to Trust Loop
          </Link>
        </div>

        <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-zinc-950">
          <h2 className="text-base font-semibold">Companies</h2>
          {companies.length === 0 ? (
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              No companies yet.
            </p>
          ) : (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {companies.map((company) => (
                <li
                  key={company.slug}
                  className="rounded-lg border border-black/[.08] p-4 transition-all duration-200 hover:border-blue-200 hover:shadow-md dark:border-white/[.145] dark:hover:border-blue-500/40"
                >
                  <Link href={`/company/${company.slug}`} className="flex items-start gap-3">
                    {company.logo ? (
                      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-md border border-black/[.06] bg-white p-1 dark:border-white/[.1] dark:bg-zinc-900">
                        <Image
                          src={company.logo}
                          alt={`${company.name} logo`}
                          fill
                          className="object-contain"
                        />
                      </div>
                    ) : null}
                    <div>
                      <div className="text-base font-semibold hover:underline">{company.name}</div>
                      <div className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {company.brief}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}
