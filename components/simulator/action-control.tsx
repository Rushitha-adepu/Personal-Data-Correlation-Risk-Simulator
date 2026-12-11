'use client'

import { cn } from '@/lib/utils'
import type { DataItem } from '@/lib/privacy-data'
import type { Action } from '@/lib/scoring'
import { SensitivityBadge } from '@/components/app/primitives'

const OPTIONS: { value: Action; label: string }[] = [
  { value: 'keep', label: 'Keep' },
  { value: 'generalize', label: 'Generalize' },
  { value: 'remove', label: 'Remove' },
]

export function ActionControl({
  item,
  action,
  onChange,
}: {
  item: DataItem
  action: Action
  onChange: (action: Action) => void
}) {
  const shown = action === 'generalize' ? item.generalized : item.value

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-background/40 p-3 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-2 text-sm font-medium">
          {item.label}
          <SensitivityBadge level={item.sensitivity} />
        </span>
        <span
          className={cn(
            'truncate font-mono text-xs',
            action === 'remove' ? 'text-muted-foreground line-through' : action === 'generalize' ? 'text-accent' : 'text-muted-foreground',
          )}
        >
          {shown}
        </span>
      </div>
      <div role="radiogroup" aria-label={`Action for ${item.label}`} className="flex shrink-0 rounded-md border border-border p-0.5">
        {OPTIONS.map((option) => {
          const selected = option.value === action
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={cn(
                'rounded px-2.5 py-1 text-xs transition-colors',
                selected
                  ? option.value === 'remove'
                    ? 'bg-destructive/20 text-destructive'
                    : option.value === 'generalize'
                      ? 'bg-accent/20 text-accent'
                      : 'bg-secondary text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
