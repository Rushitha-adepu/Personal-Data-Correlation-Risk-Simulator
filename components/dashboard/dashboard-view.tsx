'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { CORRELATIONS } from '@/lib/privacy-data'
import { computeExposure, itemsForSources } from '@/lib/scoring'
import { Panel, Stat } from '@/components/app/primitives'
import { ScoreGauge } from '@/components/app/score-gauge'
import { CategoryBreakdown } from '@/components/app/category-breakdown'
import { Tabs } from '@/components/app/tabs'
import { useAnalysis } from '@/components/app/analysis-context'
import { DetectedTable } from './detected-table'
import { SourcesList } from './sources-list'
import { InferenceList } from './inference-list'
import { Recommendations } from './recommendations'

type TabValue = 'detected' | 'sources' | 'inferences' | 'fixes'

export function DashboardView() {
  const { sources, analyzedAt } = useAnalysis()
  const [tab, setTab] = useState<TabValue>('detected')
  const sourceIds = useMemo(() => sources.map((s) => s.id), [sources])
  const items = useMemo(() => itemsForSources(sourceIds), [sourceIds])
  const itemIds = useMemo(() => new Set(items.map((i) => i.id)), [items])
  const exposure = useMemo(() => computeExposure({}, { sourceIds }), [sourceIds])
  const highCount = items.filter((i) => i.sensitivity === 'high').length
  const linkCount = CORRELATIONS.filter((e) => itemIds.has(e.source) && itemIds.has(e.target)).length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <p className="leading-relaxed">
          Illustrative results for {sources.length} source{sources.length === 1 ? '' : 's'}
          {analyzedAt ? ` scanned at ${analyzedAt.toLocaleTimeString()}` : ''}. Findings use the synthetic{' '}
          <span className="font-medium">Jordan Avery</span> dataset — no real data is processed.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr_1fr]">
        <Panel className="items-center justify-between">
          <ScoreGauge score={exposure.score} />
          <p className="text-center text-sm leading-relaxed text-muted-foreground">
            Combined, these details let a stranger verify identity and predict daily movements.
          </p>
          <Link href="/simulator" className={cn(buttonVariants({ size: 'lg' }), 'w-full')}>
            Simulate fixes
            <ArrowRight />
          </Link>
        </Panel>

        <Panel title="Exposure at a glance">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Data points found" value={items.length} />
            <Stat label="High sensitivity" value={highCount} />
            <Stat label="Correlation links" value={linkCount} />
            <Stat
              label="Active attack chains"
              value={`${exposure.chains.filter((c) => c.status === 'active').length}/${exposure.chains.length}`}
            />
          </div>
        </Panel>

        <Panel title="Risk by category" description="Share of each category's maximum exposure.">
          <CategoryBreakdown categories={exposure.categories} />
        </Panel>
      </div>

      <Panel>
        <Tabs
          label="Analysis details"
          value={tab}
          onChange={setTab}
          items={[
            { value: 'detected', label: 'Detected information', count: items.length },
            { value: 'sources', label: 'Sources', count: sources.length },
            { value: 'inferences', label: 'Inferences', count: exposure.chains.length },
            { value: 'fixes', label: 'Top fixes' },
          ]}
        >
          {tab === 'detected' && <DetectedTable items={items} />}
          {tab === 'sources' && <SourcesList sources={sources} />}
          {tab === 'inferences' && <InferenceList chains={exposure.chains} />}
          {tab === 'fixes' && <Recommendations baseline={exposure.score} sourceIds={sourceIds} />}
        </Tabs>
      </Panel>
    </div>
  )
}
