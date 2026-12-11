import Link from 'next/link'
import { computeExposure, itemsForSources } from '@/lib/scoring'
import { SensitivityBadge } from '@/components/app/primitives'

export function Recommendations({
  baseline,
  sourceIds,
}: {
  baseline: number
  sourceIds?: Iterable<string>
}) {
  const items = itemsForSources(sourceIds)
  const ranked = items
    .map((item) => ({
      item,
      reduction: baseline - computeExposure({ [item.id]: 'remove' }, { sourceIds }).score,
    }))
    .sort((a, b) => b.reduction - a.reduction)
    .slice(0, 6)

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Removing any one of these single data points lowers your score the most.
      </p>
      <ol className="flex flex-col gap-2">
        {ranked.map(({ item, reduction }) => (
          <li
            key={item.id}
            className="flex items-center gap-4 rounded-lg border border-border bg-background/40 px-4 py-3"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-sm font-medium">Remove {item.label.toLowerCase()}</span>
              <span className="truncate font-mono text-xs text-muted-foreground">{item.value}</span>
            </div>
            <SensitivityBadge level={item.sensitivity} />
            <span className="w-16 text-right font-mono text-sm text-accent">−{reduction} pts</span>
          </li>
        ))}
      </ol>
      <Link href="/simulator" className="text-sm text-primary hover:underline">
        Combine fixes in the what-if simulator
      </Link>
    </div>
  )
}
