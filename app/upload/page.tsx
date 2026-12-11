import type { Metadata } from 'next'
import { PageContainer, PageHeader } from '@/components/app/primitives'
import { UploadWorkspace } from '@/components/upload/upload-workspace'

export const metadata: Metadata = { title: 'Upload documents' }

export default function UploadPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Step 1 · Collect"
        title="Add the documents you've shared"
        description="Resumes, forms, bios and notes each leak a little. Add a few and PrivacyLens shows what they reveal together."
      />
      <UploadWorkspace />
    </PageContainer>
  )
}
