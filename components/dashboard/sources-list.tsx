import { DATA_ITEMS, type SourceDoc } from '@/lib/privacy-data'
import { formatBytes } from '@/lib/scoring'
import { Badge } from '@/components/app/primitives'

const ORIGIN_LABEL: Record<SourceDoc['origin'], string> = {
  sample: 'sample',
  upload: 'uploaded',
  paste: 'pasted',
}

export function SourcesList({ sources }: { sources: SourceDoc[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {sources.map((source) => {
        const findings = DATA_ITEMS.filter((item) => item.sources.includes(source.id))
        return (
          <li key={source.id} className="flex flex-col gap-3 rounded-lg border border-border bg-background/40 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate text-sm font-medium">{source.name}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {source.kind.toUpperCase()} · {formatBytes(source.size)}
                </span>
              </div>
              <Badge tone="muted">{ORIGIN_LABEL[source.origin]}</Badge>
            </div>
            {findings.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {findings.map((item) => (
                  <span key={item.id} className="rounded bg-secondary px-2 py-0.5 text-xs">
                    {item.label}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-muted-foreground">
                No demo findings mapped to this source. Load the sample documents to see attributed data points.
              </p>
            )}
            <span className="text-xs text-muted-foreground">{findings.length} data points attributed</span>
          </li>
        )
      })}
    </ul>
  )
}
