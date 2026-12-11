import { Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Panel } from '@/components/app/primitives'

export const ANALYSIS_STEPS = [
  'Extracting text from sources',
  'Detecting personal data points',
  'Mapping cross-document correlations',
  'Scoring exposure',
]

export function AnalysisProgress({ step }: { step: number }) {
  return (
    <Panel title="Simulated analysis">
      <ol className="flex flex-col gap-2.5" aria-live="polite">
        {ANALYSIS_STEPS.map((label, index) => {
          const done = step > index
          const current = step === index
          return (
            <li key={label} className="flex items-center gap-3 text-sm">
              <span
                className={cn(
                  'flex size-5 items-center justify-center rounded-full border',
                  done ? 'border-accent bg-accent text-accent-foreground' : 'border-border text-muted-foreground',
                )}
              >
                {done ? (
                  <Check className="size-3" aria-hidden="true" />
                ) : current ? (
                  <Loader2 className="size-3 animate-spin" aria-hidden="true" />
                ) : null}
              </span>
              <span className={cn(done || current ? 'text-foreground' : 'text-muted-foreground')}>{label}</span>
            </li>
          )
        })}
      </ol>
    </Panel>
  )
}
