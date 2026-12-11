import type { Metadata } from 'next'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/app/primitives'
import { DashboardView } from '@/components/dashboard/dashboard-view'

export const metadata: Metadata = { title: 'Analysis dashboard' }

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Step 2 · Analyze"
        title="Exposure dashboard"
        description="What was detected, where it came from, and which combinations create the most risk."
        actions={
          <Link href="/graph" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'px-4')}>
            Open correlation graph
          </Link>
        }
      />
      <DashboardView />
    </PageContainer>
  )
}
