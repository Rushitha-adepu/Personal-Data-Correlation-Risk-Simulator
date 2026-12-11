import type { Metadata } from 'next'
import { PageContainer, PageHeader } from '@/components/app/primitives'
import { GraphExplorer } from '@/components/graph/graph-explorer'

export const metadata: Metadata = { title: 'Correlation graph' }

export default function GraphPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Step 3 · Correlate"
        title="Correlation graph"
        description="Each node is a detected detail. Each line is a way two details reinforce each other. Trace the chains an attacker would follow."
      />
      <GraphExplorer />
    </PageContainer>
  )
}
