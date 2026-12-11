'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ScanSearch } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Panel } from '@/components/app/primitives'
import { Tabs } from '@/components/app/tabs'
import { useAnalysis } from '@/components/app/analysis-context'
import { SAMPLE_DOCUMENTS, SAMPLE_PASTE_TEXT, type SourceDoc } from '@/lib/privacy-data'
import { FileDropzone, type SelectedFile } from './file-dropzone'
import { FileList } from './file-list'
import { PasteTextPanel } from './paste-text-panel'
import { AnalysisProgress, ANALYSIS_STEPS } from './analysis-progress'

type Mode = 'files' | 'text'

export function UploadWorkspace() {
  const router = useRouter()
  const { setAnalyzedSources } = useAnalysis()
  const [mode, setMode] = useState<Mode>('files')
  const [files, setFiles] = useState<SelectedFile[]>([])
  const [text, setText] = useState('')
  const [step, setStep] = useState<number | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const validFiles = files.filter((f) => !f.error)
  const hasText = text.trim().length > 0
  const canRun = (validFiles.length > 0 || hasText) && step === null

  const loadSamples = () => {
    setFiles(
      SAMPLE_DOCUMENTS.flatMap((d): SelectedFile[] =>
        d.kind === 'text' ? [] : [{ id: d.id, name: d.name, size: d.size, kind: d.kind }],
      ),
    )
    setText(SAMPLE_PASTE_TEXT)
  }

  const runAnalysis = () => {
    const sources: SourceDoc[] = [
      ...validFiles.map((f) => ({
        id: f.id,
        name: f.name,
        size: f.size,
        kind: f.kind as SourceDoc['kind'],
        origin: SAMPLE_DOCUMENTS.some((d) => d.id === f.id) ? ('sample' as const) : ('upload' as const),
      })),
      ...(hasText
        ? [
            {
              id: text.trim() === SAMPLE_PASTE_TEXT.trim() ? 'd4' : 'paste',
              name: 'Pasted text',
              size: new Blob([text]).size,
              kind: 'text' as const,
              origin: 'paste' as const,
            },
          ]
        : []),
    ]

    setStep(0)
    ANALYSIS_STEPS.forEach((_, index) => {
      timers.current.push(setTimeout(() => setStep(index + 1), (index + 1) * 650))
    })
    timers.current.push(
      setTimeout(() => {
        setAnalyzedSources(sources)
        router.push('/dashboard')
      }, ANALYSIS_STEPS.length * 650 + 400),
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <Panel>
        <Tabs
          label="Input method"
          value={mode}
          onChange={setMode}
          items={[
            { value: 'files', label: 'Upload files', count: validFiles.length },
            { value: 'text', label: 'Paste text', count: hasText ? 1 : 0 },
          ]}
        >
          {mode === 'files' ? (
            <div className="flex flex-col gap-4">
              <FileDropzone onAdd={(added) => setFiles((prev) => [...prev, ...added])} disabled={step !== null} />
              <FileList files={files} onRemove={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))} />
            </div>
          ) : (
            <PasteTextPanel value={text} onChange={setText} disabled={step !== null} />
          )}
        </Tabs>
      </Panel>

      <div className="flex flex-col gap-6">
        <Panel title="Ready to scan" description="Everything stays in your browser. Results use a synthetic dataset.">
          <ul className="flex flex-col gap-2 text-sm">
            <SummaryRow label="Documents" value={validFiles.length} />
            <SummaryRow label="Pasted text" value={hasText ? `${text.trim().length} chars` : '—'} />
          </ul>
          <Button size="lg" className="h-10 w-full" disabled={!canRun} onClick={runAnalysis}>
            <ScanSearch />
            {step === null ? 'Run analysis' : 'Analyzing…'}
          </Button>
          <button
            type="button"
            onClick={loadSamples}
            disabled={step !== null}
            className={cn('text-sm text-primary hover:underline disabled:opacity-50')}
          >
            Load sample documents
          </button>
        </Panel>
        {step !== null && <AnalysisProgress step={step} />}
      </div>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <li className="flex items-center justify-between rounded-md bg-background/50 px-3 py-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono text-xs">{value}</span>
    </li>
  )
}
