import { cn } from '@/lib/utils'
import { ITEM_BY_ID } from '@/lib/privacy-data'
import type { ChainResult } from '@/lib/scoring'
import { Badge } from '@/components/app/primitives'

const STATUS_TONE = { active: 'destructive', weakened: 'primary', broken: 'accent' } as const

export function InferenceList({ chains, compact = false }: { chains: ChainResult[]; compact?: boolean }) {
  return (
    <ul className={cn('grid gap-3', !compact && 'md:grid-cols-2')}>
      {chains.map((chain) => (
        <li key={chain.id} className="flex flex-col gap-3 rounded-lg border border-border bg-background/40 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-sm font-medium">{chain.title}</h3>
            <Badge tone={STATUS_TONE[chain.status]}>{chain.status}</Badge>
          </div>
          {!compact && <p className="text-sm leading-relaxed text-muted-foreground">{chain.description}</p>}
          <ol className="flex flex-wrap items-center gap-1.5 text-xs" aria-label="Data points in this chain">
            {chain.nodes.map((id, index) => (
              <li key={id} className="flex items-center gap-1.5">
                <span className="rounded bg-secondary px-2 py-0.5">{ITEM_BY_ID[id].label}</span>
                {index < chain.nodes.length - 1 && (
                  <span className="text-muted-foreground" aria-hidden="true">
                    +
                  </span>
                )}
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ul>
  )
}
