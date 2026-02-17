'use client'

import Hero from '@/components/Hero'
import ProblemStatement from '@/components/ProblemStatement'
import Solution from '@/components/Solution'
import HowItWorks from '@/components/HowItWorks'
import Architecture from '@/components/Architecture'
import Features from '@/components/Features'
import CTASection from '@/components/CTASection'

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ProblemStatement />
      <Solution />
      <HowItWorks />
      <Architecture />
      <Features />
      <CTASection />
    </div>
  )
}
