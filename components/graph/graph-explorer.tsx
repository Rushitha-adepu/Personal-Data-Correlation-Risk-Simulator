'use client'

import { useMemo, useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  CATEGORIES,
  CATEGORY_LABELS,
  CORRELATIONS,
  DATA_ITEMS,
  INFERENCE_CHAINS,
  type Category,
  type Sensitivity,
} from '@/lib/privacy-data'
import { Panel } from '@/components/app/primitives'
import { CorrelationGraph } from './correlation-graph'
import { GraphDetails } from './graph-details'

const SENSITIVITIES: Sensitivity[] = ['high', 'medium', 'low']

export function GraphExplorer() {
  const [categories, setCategories] = useState<Set<Category>>(new Set(CATEGORIES))
  const [sensitivities, setSensitivities] = useState<Set<Sensitivity>>(new Set(SENSITIVITIES))
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null)
  const [chainId, setChainId] = useState<string | null>(null)
  const [showLabels, setShowLabels] = useState(true)
  const [showWeights, setShowWeights] = useState(true)
  const [zoom, setZoom] = useState(1)
  const [layoutKey, setLayoutKey] = useState(0)

  const visibleIds = useMemo(
    () =>
      new Set(
        DATA_ITEMS.filter((item) => categories.has(item.category) && sensitivities.has(item.sensitivity)).map(
          (item) => item.id,
        ),
      ),
    [categories, sensitivities],
  )

  const highlightIds = useMemo(() => {
    const chain = INFERENCE_CHAINS.find((c) => c.id === chainId)
    return chain ? new Set(chain.nodes) : undefined
  }, [chainId])

  const visibleLinks = CORRELATIONS.filter((e) => visibleIds.has(e.source) && visibleIds.has(e.target)).length

  const selectNode = (id: string | null) => {
    setSelectedId(id)
    setSelectedEdgeId(null)
    if (id) setChainId(null)
  }
  const selectEdge = (id: string | null) => {
    setSelectedEdgeId(id)
    setSelectedId(null)
    if (id) setChainId(null)
  }
  const selectChain = (id: string | null) => {
    setChainId(id)
    setSelectedId(null)
    setSelectedEdgeId(null)
  }

  const reset = () => {
    setCategories(new Set(CATEGORIES))
    setSensitivities(new Set(SENSITIVITIES))
    setZoom(1)
    setLayoutKey((k) => k + 1)
    selectChain(null)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
          <FilterRow label="Category">
            {CATEGORIES.map((category) => (
              <Chip
                key={category}
                active={categories.has(category)}
                onClick={() => setCategories((prev) => toggle(prev, category))}
              >
                {CATEGORY_LABELS[category]}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="Sensitivity">
            {SENSITIVITIES.map((level) => (
              <Chip
                key={level}
                active={sensitivities.has(level)}
                onClick={() => setSensitivities((prev) => toggle(prev, level))}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-2 rounded-full',
                    level === 'high' ? 'bg-destructive' : level === 'medium' ? 'bg-primary' : 'bg-accent',
                  )}
                />
                <span className="capitalize">{level}</span>
              </Chip>
            ))}
          </FilterRow>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border bg-card grid-backdrop">
          <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-2">
            <Toggle checked={showLabels} onChange={setShowLabels} label="Labels" />
            <Toggle checked={showWeights} onChange={setShowWeights} label="Link strength" />
          </div>
          <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-lg border border-border bg-background/80 p-1 backdrop-blur">
            <IconButton label="Zoom out" onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.2).toFixed(1)))}>
              <Minus className="size-4" />
            </IconButton>
            <span className="w-12 text-center font-mono text-xs text-muted-foreground">{Math.round(zoom * 100)}%</span>
            <IconButton label="Zoom in" onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(1)))}>
              <Plus className="size-4" />
            </IconButton>
            <IconButton label="Reset view and filters" onClick={reset}>
              <RotateCcw className="size-4" />
            </IconButton>
          </div>
          <div className="aspect-[4/3] w-full pt-12 md:aspect-[16/10]">
            <CorrelationGraph
              visibleIds={visibleIds}
              selectedId={selectedId}
              selectedEdgeId={selectedEdgeId}
              highlightIds={highlightIds}
              onSelectNode={selectNode}
              onSelectEdge={selectEdge}
              showLabels={showLabels}
              showWeights={showWeights}
              zoom={zoom}
              layoutKey={layoutKey}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
            <span>
              Showing <span className="font-mono text-foreground">{visibleIds.size}</span> data points and{' '}
              <span className="font-mono text-foreground">{visibleLinks}</span> correlations
            </span>
            <span>Drag nodes or the canvas · click a node or link for details</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <GraphDetails
          selectedId={selectedId}
          selectedEdgeId={selectedEdgeId}
          onSelectNode={selectNode}
          onSelectEdge={selectEdge}
        />
        <Panel title="Inference chains" description="Highlight how details combine into a specific attack.">
          <ul className="flex flex-col gap-2">
            {INFERENCE_CHAINS.map((chain) => {
              const active = chainId === chain.id
              return (
                <li key={chain.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectChain(active ? null : chain.id)}
                    className={cn(
                      'flex w-full flex-col gap-1 rounded-lg border p-3 text-left transition-colors',
                      active ? 'border-primary bg-primary/10' : 'border-border hover:bg-secondary/60',
                    )}
                  >
                    <span className="flex items-center justify-between gap-2 text-sm font-medium">
                      {chain.title}
                      <span
                        className={cn(
                          'font-mono text-xs',
                          chain.severity === 'high' ? 'text-destructive' : 'text-primary',
                        )}
                      >
                        {chain.severity}
                      </span>
                    </span>
                    <span className="text-xs text-muted-foreground">{chain.nodes.length} linked data points</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </Panel>
      </div>
    </div>
  )
}

function toggle<T>(set: Set<T>, value: T) {
  const next = new Set(set)
  if (next.has(value)) {
    if (next.size > 1) next.delete(value)
  } else next.add(value)
  return next
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="w-24 shrink-0 text-xs text-muted-foreground">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors',
        active
          ? 'border-primary/50 bg-primary/15 text-foreground'
          : 'border-border text-muted-foreground hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 rounded-lg border border-border bg-background/80 px-2.5 py-1.5 text-xs backdrop-blur"
    >
      <span className={cn('relative h-4 w-7 rounded-full transition-colors', checked ? 'bg-accent' : 'bg-secondary')}>
        <span
          className={cn(
            'absolute top-0.5 size-3 rounded-full bg-background transition-transform',
            checked ? 'translate-x-3.5' : 'translate-x-0.5',
          )}
        />
      </span>
      {label}
    </button>
  )
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
    >
      {children}
    </button>
  )
}
