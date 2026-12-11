'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CATEGORIES, CATEGORY_LABELS, DATA_ITEMS } from '@/lib/privacy-data'
import { computeExposure, type Action, type ActionMap } from '@/lib/scoring'
import { Panel } from '@/components/app/primitives'
import { ScoreGauge } from '@/components/app/score-gauge'
import { CategoryBreakdown } from '@/components/app/category-breakdown'
import { CorrelationGraph } from '@/components/graph/correlation-graph'
import { InferenceList } from '@/components/dashboard/inference-list'
import { ActionControl } from './action-control'
import { PRESETS } from './presets'

export function SimulatorView() {
  const [actions, setActions] = useState<ActionMap>({})
  const [presetId, setPresetId] = useState<string | null>(null)

  const before = useMemo(() => computeExposure(), [])
  const after = useMemo(() => computeExposure(actions), [actions])
  const delta = before.score - after.score
  const changed = Object.values(actions).filter((a) => a !== 'keep').length

  const visibleIds = useMemo(
    () => new Set(DATA_ITEMS.filter((i) => actions[i.id] !== 'remove').map((i) => i.id)),
    [actions],
  )

  const setAction = (id: string, action: Action) => {
    setActions((prev) => ({ ...prev, [id]: action }))
    setPresetId(null)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <div className="flex min-w-0 flex-col gap-6">
        <Panel
          title="Scenario presets"
          description="Start from a common cleanup, then fine-tune each data point."
          action={
            <button
              type="button"
              onClick={() => {
                setActions({})
                setPresetId(null)
              }}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset
            </button>
          }
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {PRESETS.map((preset) => {
              const active = presetId === preset.id
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActions(preset.actions)
                    setPresetId(preset.id)
                  }}
                  className={cn(
                    'flex flex-col gap-1 rounded-lg border p-3 text-left transition-colors',
                    active ? 'border-accent bg-accent/10' : 'border-border hover:bg-secondary/60',
                  )}
                >
                  <span className="text-sm font-medium">{preset.label}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{preset.description}</span>
                </button>
              )
            })}
          </div>
        </Panel>

        <Panel title="Data point controls" description="Keep, generalize to a vaguer value, or remove entirely.">
          <div className="flex flex-col gap-6">
            {CATEGORIES.map((category) => (
              <fieldset key={category} className="flex flex-col gap-2">
                <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {CATEGORY_LABELS[category]}
                </legend>
                {DATA_ITEMS.filter((i) => i.category === category).map((item) => (
                  <ActionControl
                    key={item.id}
                    item={item}
                    action={actions[item.id] ?? 'keep'}
                    onChange={(a) => setAction(item.id, a)}
                  />
                ))}
              </fieldset>
            ))}
          </div>
        </Panel>
      </div>

      <div className="flex flex-col gap-6 lg:sticky lg:top-20 lg:self-start">
        <Panel title="Before / after">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <ScoreGauge score={before.score} label="Current" size="md" />
            <ArrowRight className="size-5 text-muted-foreground" aria-hidden="true" />
            <ScoreGauge score={after.score} label="Simulated" size="md" />
          </div>
          <div
            className="flex items-center justify-between rounded-lg bg-background/50 px-4 py-3 text-sm"
            aria-live="polite"
          >
            <span className="text-muted-foreground">
              {changed} change{changed === 1 ? '' : 's'} · {after.activeLinks} links remain
            </span>
            <span
              className={cn(
                'font-mono font-medium',
                delta > 0 ? 'text-accent' : delta < 0 ? 'text-destructive' : 'text-muted-foreground',
              )}
            >
              {delta > 0 ? `−${delta}` : delta < 0 ? `+${Math.abs(delta)}` : '0'} pts
            </span>
          </div>
        </Panel>

        <Panel title="Remaining correlations">
          <div className="aspect-[16/10] overflow-hidden rounded-lg border border-border bg-background/40 grid-backdrop">
            <CorrelationGraph visibleIds={visibleIds} interactive={false} showLabels={false} />
          </div>
        </Panel>

        <Panel title="Category change">
          <CategoryBreakdown categories={after.categories} baseline={before.categories} />
        </Panel>

        <Panel title="Attack chains">
          <InferenceList chains={after.chains} compact />
        </Panel>
      </div>
    </div>
  )
}
