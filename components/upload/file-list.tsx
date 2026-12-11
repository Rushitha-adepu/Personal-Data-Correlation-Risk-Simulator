import { AlertTriangle, FileText, X } from 'lucide-react'
import { formatBytes } from '@/lib/scoring'
import type { SelectedFile } from './file-dropzone'

export function FileList({ files, onRemove }: { files: SelectedFile[]; onRemove: (id: string) => void }) {
  if (files.length === 0) {
    return <p className="text-sm text-muted-foreground">No files selected yet.</p>
  }

  return (
    <ul className="flex flex-col gap-2" aria-label="Selected files">
      {files.map((file) => (
        <li
          key={file.id}
          className="flex items-center gap-3 rounded-lg border border-border bg-background/40 px-3 py-2.5"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary font-mono text-[10px] uppercase text-muted-foreground">
            {file.kind === 'unknown' ? <FileText className="size-4" aria-hidden="true" /> : file.kind}
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">{file.name}</span>
            {file.error ? (
              <span className="flex items-center gap-1 text-xs text-destructive">
                <AlertTriangle className="size-3" aria-hidden="true" />
                {file.error}
              </span>
            ) : (
              <span className="font-mono text-xs text-muted-foreground">{formatBytes(file.size)} · ready</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onRemove(file.id)}
            aria-label={`Remove ${file.name}`}
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </li>
      ))}
    </ul>
  )
}
