import { cn } from '@/lib/utils'
import { CATEGORY_LABELS } from '@/lib/privacy-data'
import { riskBand, TONE_BG, type CategoryResult } from '@/lib/scoring'

export function CategoryBreakdown({
  categories,
  baseline,
}: {
  categories: CategoryResult[]
  baseline?: CategoryResult[]
}) {
  return (
    <ul className="flex flex-col gap-3">
      {categories.map((entry) => {
        const before = baseline?.find((b) => b.category === entry.category)?.percent
        const tone = riskBand(entry.percent).tone
        return (
          <li key={entry.category} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span>{CATEGORY_LABELS[entry.category]}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {before !== undefined && before !== entry.percent && (
                  <span className="mr-2 line-through opacity-60">{before}%</span>
                )}
                {entry.percent}%
              </span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-secondary">
              {before !== undefined && (
                <div className="absolute inset-y-0 left-0 rounded-full bg-muted-foreground/25" style={{ width: `${before}%` }} />
              )}
              <div
                className={cn('absolute inset-y-0 left-0 rounded-full transition-[width] duration-500', TONE_BG[tone])}
                style={{ width: `${entry.percent}%` }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
