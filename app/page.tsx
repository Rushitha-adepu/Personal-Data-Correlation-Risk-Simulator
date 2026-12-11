import { Hero } from '@/components/landing/hero'
import { HowItWorks } from '@/components/landing/how-it-works'
import { ChainShowcase } from '@/components/landing/chain-showcase'

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <ChainShowcase />
    </>
  )
}
