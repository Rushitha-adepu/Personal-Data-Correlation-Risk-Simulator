'use client'

import { MousePointerClick } from 'lucide-react'
import { CATEGORY_LABELS, CORRELATIONS, ITEM_BY_ID, SAMPLE_DOCUMENTS } from '@/lib/privacy-data'
import { Badge, Panel, SensitivityBadge } from '@/components/app/primitives'

export function GraphDetails({
  selectedId,
  selectedEdgeId,
  onSelectNode,
  onSelectEdge,
}: {
  selectedId: string | null
  selectedEdgeId: string | null
  onSelectNode: (id: string | null) => void
  onSelectEdge: (id: string | null) => void
}) {
  const edge = CORRELATIONS.find((e) => e.id === selectedEdgeId)

  if (edge) {
    const a = ITEM_BY_ID[edge.source]
    const b = ITEM_BY_ID[edge.target]
    return (
      <Panel title="Correlation link" description="Why these two details amplify each other.">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button type="button" className="font-medium text-primary hover:underline" onClick={() => onSelectNode(a.id)}>
            {a.label}
          </button>
          <span className="text-muted-foreground">+</span>
          <button type="button" className="font-medium text-primary hover:underline" onClick={() => onSelectNode(b.id)}>
            {b.label}
          </button>
        </div>
        <p className="text-sm leading-relaxed">{edge.reason}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          Link strength
          <Badge tone={edge.weight === 3 ? 'destructive' : edge.weight === 2 ? 'primary' : 'accent'}>
            {['weak', 'moderate', 'strong'][edge.weight - 1]}
          </Badge>
        </div>
      </Panel>
    )
  }

  const item = selectedId ? ITEM_BY_ID[selectedId] : null
  if (!item) {
    return (
      <Panel>
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <MousePointerClick className="size-6 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm font-medium">Select a node or link</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Larger nodes have more correlations. Color shows sensitivity.
          </p>
        </div>
      </Panel>
    )
  }

  const links = CORRELATIONS.filter((e) => e.source === item.id || e.target === item.id)

  return (
    <Panel title={item.label} action={<SensitivityBadge level={item.sensitivity} />}>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="text-muted-foreground">Value</dt>
        <dd className="font-mono text-xs leading-5">{item.value}</dd>
        <dt className="text-muted-foreground">Category</dt>
        <dd>{CATEGORY_LABELS[item.category]}</dd>
        <dt className="text-muted-foreground">Confidence</dt>
        <dd className="font-mono text-xs leading-5">{Math.round(item.confidence * 100)}%</dd>
        <dt className="text-muted-foreground">Found in</dt>
        <dd className="flex flex-col gap-0.5 font-mono text-xs leading-5">
          {item.sources.map((id) => (
            <span key={id}>{SAMPLE_DOCUMENTS.find((d) => d.id === id)?.name}</span>
          ))}
        </dd>
      </dl>
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {links.length} correlations
        </h3>
        <ul className="flex flex-col gap-1.5">
          {links.map((link) => {
            const other = ITEM_BY_ID[link.source === item.id ? link.target : link.source]
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onSelectEdge(link.id)}
                  className="flex w-full flex-col gap-0.5 rounded-md border border-border p-2.5 text-left hover:bg-secondary/60"
                >
                  <span className="text-sm font-medium">{other.label}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{link.reason}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </Panel>
  )
}
