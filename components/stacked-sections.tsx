"use client"

import { SignalsSection } from "@/components/signals-section"
import { WorkSection } from "@/components/work-section"
import { PrinciplesSection } from "@/components/principles-section"
import { SponsorsSection } from "@/components/sponsors-section"

export function StackedSections() {
  return (
    <div className="relative z-10">
      <SignalsSection />
      <WorkSection />
      <PrinciplesSection />
      <SponsorsSection />
    </div>
  )
}
