'use client'

import { useId, useState } from 'react'
import { Search } from 'lucide-react'
import {
  CATEGORIES,
  CATEGORY_LABELS,
  CORRELATIONS,
  type Category,
  type DataItem,
} from '@/lib/privacy-data'
import { SensitivityBadge } from '@/components/app/primitives'

export function DetectedTable({ items }: { items: DataItem[] }) {
  const searchId = useId()
  const categoryId = useId()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'all'>('all')

  const rows = items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || item.label.toLowerCase().includes(q) || item.value.toLowerCase().includes(q)
    return matchesCategory && matchesQuery
  })

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor={searchId} className="sr-only">
            Search detected information
          </label>
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search label or value"
            className="h-9 w-full rounded-lg border border-input bg-background/50 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          />
        </div>
        <label htmlFor={categoryId} className="sr-only">
          Filter by category
        </label>
        <select
          id={categoryId}
          value={category}
          onChange={(e) => setCategory(e.target.value as Category | 'all')}
          className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-background/50 text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-medium">Data point</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Value</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Category</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Sensitivity</th>
              <th scope="col" className="px-4 py-2.5 text-right font-medium">Links</th>
              <th scope="col" className="px-4 py-2.5 text-right font-medium">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.id} className="border-t border-border hover:bg-secondary/40">
                <td className="px-4 py-3 font-medium">{item.label}</td>
                <td className="px-4 py-3 font-mono text-xs">{item.value}</td>
                <td className="px-4 py-3 text-muted-foreground">{CATEGORY_LABELS[item.category]}</td>
                <td className="px-4 py-3">
                  <SensitivityBadge level={item.sensitivity} />
                </td>
                <td className="px-4 py-3 text-right font-mono text-xs">
                  {CORRELATIONS.filter((e) => e.source === item.id || e.target === item.id).length}
                </td>
                <td className="px-4 py-3 text-right font-mono text-xs">{Math.round(item.confidence * 100)}%</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No data points match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
