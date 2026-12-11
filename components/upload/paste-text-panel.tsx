'use client'

import { useId } from 'react'

const MAX_CHARS = 20000

export function PasteTextPanel({
  value,
  onChange,
  disabled,
}: {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        Paste any text — emails, bios, form responses, notes
      </label>
      <textarea
        id={id}
        value={value}
        disabled={disabled}
        maxLength={MAX_CHARS}
        onChange={(e) => onChange(e.target.value)}
        rows={12}
        placeholder="e.g. Hi, I'm Sam from Riverside — you can reach me at…"
        className="w-full resize-y rounded-lg border border-input bg-background/50 p-3 font-mono text-sm leading-relaxed placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60"
      />
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Text is never sent anywhere.</span>
        <span className="font-mono">
          {value.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
        </span>
      </div>
    </div>
  )
}
