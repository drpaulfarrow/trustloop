import Image from 'next/image'
import Link from 'next/link'

type Label = {
  href: string
  text: string
  className: string
}

export default function Home() {
  const labels: Label[] = [
    {
      href: '/category/content-matching-attribution',
      text: 'Content matching & attribution',
      className: 'left-1/2 top-[18%] -translate-x-1/2',
    },
    {
      href: '/category/usage-measurement',
      text: 'Usage measurement',
      className: 'right-[6%] top-[34%]',
    },
    {
      href: '/category/audited-settlement',
      text: 'Audited settlement',
      className: 'right-[6%] top-[64%]',
    },
    {
      href: '/category/dispute-resolution-policy-enforcement',
      text: 'Dispute resolution & policy enforcement',
      className: 'left-1/2 bottom-[16%] -translate-x-1/2 text-center',
    },
    {
      href: '/category/publisher-confidence',
      text: 'Publisher confidence',
      className: 'left-[6%] top-[66%]',
    },
    {
      href: '/category/registration-labeling',
      text: 'Registration & labeling',
      className: 'left-[6%] top-[34%]',
    },
  ]

  return (
    <div suppressHydrationWarning className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-6 py-12">
        <div suppressHydrationWarning className="relative w-full max-w-3xl">
          <div suppressHydrationWarning className="relative aspect-square w-full">
            <div suppressHydrationWarning className="absolute inset-0 text-blue-600 animate-fade-in-up dark:text-blue-400">
              <Image
                src="/trust-loop.svg"
                alt="Trust Loop"
                fill
                priority
                className="object-contain"
              />
            </div>

            <div suppressHydrationWarning className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center animate-fade-in-up animate-delay-200">
              <div suppressHydrationWarning className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent drop-shadow-sm dark:from-blue-400 dark:via-blue-300 dark:to-indigo-400 sm:text-4xl md:text-5xl">
                Trust Loop
              </div>
            </div>

            {labels.map((label) => (
              <Link
                key={label.href}
                href={label.href}
                className={`absolute max-w-[14rem] rounded-lg border border-black/[.06] bg-white px-3 py-1.5 text-xs font-medium text-blue-700 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-white/[.1] dark:bg-zinc-900 dark:text-blue-300 dark:hover:border-blue-500/40 dark:hover:shadow-blue-500/10 sm:max-w-[16rem] sm:text-sm ${label.className}`}
              >
                {label.text}
              </Link>
            ))}
          </div>

          <p className="mt-8 text-center text-sm font-medium text-zinc-400 animate-fade-in-up animate-delay-500 dark:text-zinc-500">
            Click a label to explore companies in that category
          </p>
        </div>
      </main>
    </div>
  )
}
