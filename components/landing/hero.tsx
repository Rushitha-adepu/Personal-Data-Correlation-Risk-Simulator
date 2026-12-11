import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { CorrelationGraph } from '@/components/graph/correlation-graph'
import { computeExposure } from '@/lib/scoring'

export function Hero() {
  const { score } = computeExposure()
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:px-6 lg:grid-cols-[1fr_1.15fr] lg:py-24">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Personal data correlation risk</p>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            One detail is harmless. Sixteen, connected, are a profile.
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            PrivacyLens maps how the scraps you share across resumes, forms and bios link together — then lets you
            simulate exactly which removals break the chains attackers rely on.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/upload" className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5')}>
              Start a scan
              <ArrowRight />
            </Link>
            <Link href="/dashboard" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5')}>
              View sample report
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">Runs entirely in your browser on a synthetic demo persona.</p>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border bg-card grid-backdrop">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <span className="font-mono text-xs text-muted-foreground">sample_persona · jordan_avery</span>
            <span className="font-mono text-xs">
              exposure <span className="text-destructive">{score}</span>/100
            </span>
          </div>
          <div className="aspect-[16/10]">
            <CorrelationGraph interactive={false} />
          </div>
        </div>
      </div>
    </section>
  )
}
