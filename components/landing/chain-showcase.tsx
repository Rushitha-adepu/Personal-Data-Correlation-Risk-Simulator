import Link from 'next/link'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { computeExposure } from '@/lib/scoring'
import { InferenceList } from '@/components/dashboard/inference-list'

export function ChainShowcase() {
  const { chains } = computeExposure()
  return (
    <section className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <h2 className="text-balance text-3xl font-semibold tracking-tight">
            Risk lives in the combinations
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            A pet&apos;s name on a bio, a birth year on a form, a bank on an expense note. Separately they look
            trivial. PrivacyLens flags the inference chains that turn them into account takeover, stalking or
            targeted phishing.
          </p>
          <Link href="/simulator" className={cn(buttonVariants({ size: 'lg' }), 'h-11 w-fit px-5')}>
            Try breaking a chain
          </Link>
        </div>
        <InferenceList chains={chains.slice(0, 4)} />
      </div>
    </section>
  )
}
