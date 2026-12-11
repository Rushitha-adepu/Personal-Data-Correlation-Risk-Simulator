import type { Metadata } from 'next'
import { PageContainer, PageHeader } from '@/components/app/primitives'
import { SimulatorView } from '@/components/simulator/simulator-view'

export const metadata: Metadata = { title: 'What-if simulator' }

export default function SimulatorPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Step 4 · Reduce"
        title="Privacy what-if simulator"
        description="Change what you share and watch the score, links and attack chains respond in real time."
      />
      <SimulatorView />
    </PageContainer>
  )
}
