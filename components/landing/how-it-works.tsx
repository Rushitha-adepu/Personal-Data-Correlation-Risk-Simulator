import Link from 'next/link'
import { FileUp, Gauge, Network, SlidersHorizontal } from 'lucide-react'

const STEPS = [
  {
    href: '/upload',
    icon: FileUp,
    title: 'Collect',
    body: 'Drop in PDFs, DOCX and TXT files or paste text you have shared publicly.',
  },
  {
    href: '/dashboard',
    icon: Gauge,
    title: 'Analyze',
    body: 'See every detected data point, its sensitivity, and an overall exposure score.',
  },
  {
    href: '/graph',
    icon: Network,
    title: 'Correlate',
    body: 'Explore an interactive graph of how details combine into attack chains.',
  },
  {
    href: '/simulator',
    icon: SlidersHorizontal,
    title: 'Reduce',
    body: 'Remove or generalize details and compare before/after scores instantly.',
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-6">
      <div className="flex max-w-2xl flex-col gap-3">
        <h2 className="text-balance text-3xl font-semibold tracking-tight">From scattered documents to a fix list</h2>
        <p className="leading-relaxed text-muted-foreground">
          Four steps, each its own workspace. Jump in anywhere — sample data is preloaded.
        </p>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.href}>
            <Link
              href={step.href}
              className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <step.icon className="size-5 text-primary" aria-hidden="true" />
                <span className="font-mono text-xs text-muted-foreground">step {index + 1}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold group-hover:text-primary">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
