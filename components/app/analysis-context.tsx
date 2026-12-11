'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import { SAMPLE_DOCUMENTS, type SourceDoc } from '@/lib/privacy-data'

interface AnalysisState {
  sources: SourceDoc[]
  analyzedAt: Date | null
  setAnalyzedSources: (sources: SourceDoc[]) => void
}

const AnalysisContext = createContext<AnalysisState | null>(null)

export function AnalysisProvider({ children }: { children: React.ReactNode }) {
  const [sources, setSources] = useState<SourceDoc[]>(SAMPLE_DOCUMENTS)
  const [analyzedAt, setAnalyzedAt] = useState<Date | null>(null)

  const value = useMemo<AnalysisState>(
    () => ({
      sources,
      analyzedAt,
      setAnalyzedSources: (next) => {
        setSources(next)
        setAnalyzedAt(new Date())
      },
    }),
    [sources, analyzedAt],
  )

  return <AnalysisContext.Provider value={value}>{children}</AnalysisContext.Provider>
}

export function useAnalysis() {
  const context = useContext(AnalysisContext)
  if (!context) throw new Error('useAnalysis must be used within AnalysisProvider')
  return context
}
