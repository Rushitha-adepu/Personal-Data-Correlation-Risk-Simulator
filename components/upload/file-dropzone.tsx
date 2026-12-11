'use client'

import { useId, useRef, useState } from 'react'
import { UploadCloud } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SelectedFile {
  id: string
  name: string
  size: number
  kind: 'pdf' | 'docx' | 'txt' | 'unknown'
  error?: string
}

const MAX_BYTES = 10 * 1024 * 1024
const ACCEPT = '.pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain'

function toSelected(file: File): SelectedFile {
  const ext = file.name.split('.').pop()?.toLowerCase()
  const kind: SelectedFile['kind'] = ext === 'pdf' || ext === 'docx' || ext === 'txt' ? ext : 'unknown'
  let error: string | undefined
  if (kind === 'unknown') error = 'Unsupported type — use PDF, DOCX or TXT'
  else if (file.size > MAX_BYTES) error = 'File exceeds 10 MB'
  return { id: crypto.randomUUID(), name: file.name, size: file.size, kind, error }
}

export function FileDropzone({ onAdd, disabled }: { onAdd: (files: SelectedFile[]) => void; disabled?: boolean }) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const dragDepth = useRef(0)

  const handleFiles = (list: FileList | null) => {
    if (!list?.length) return
    onAdd(Array.from(list).map(toSelected))
  }

  return (
    <div
      onDragEnter={(e) => {
        e.preventDefault()
        if (disabled) return
        dragDepth.current += 1
        setDragging(true)
      }}
      onDragOver={(e) => {
        e.preventDefault()
      }}
      onDragLeave={(e) => {
        e.preventDefault()
        if (disabled) return
        dragDepth.current = Math.max(0, dragDepth.current - 1)
        if (dragDepth.current === 0) setDragging(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        dragDepth.current = 0
        setDragging(false)
        if (!disabled) handleFiles(e.dataTransfer.files)
      }}
      className={cn(
        'flex flex-col items-center gap-3 rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors',
        dragging ? 'border-primary bg-primary/10' : 'border-border bg-background/40',
        disabled && 'opacity-60',
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <UploadCloud className="size-6" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="font-medium">Drag and drop documents here</p>
        <p className="text-sm text-muted-foreground">PDF, DOCX or TXT · up to 10 MB each</p>
      </div>
      <label
        htmlFor={inputId}
        className={cn(
          'cursor-pointer rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium hover:bg-secondary/70 focus-within:outline-2',
          disabled && 'pointer-events-none',
        )}
      >
        Browse files
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        multiple
        accept={ACCEPT}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          handleFiles(e.target.files)
          if (inputRef.current) inputRef.current.value = ''
        }}
      />
    </div>
  )
}
