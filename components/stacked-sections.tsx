"use client"

import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack"
import { SignalsSection } from "@/components/signals-section"
import { WorkSection } from "@/components/work-section"
import { PrinciplesSection } from "@/components/principles-section"

export function StackedSections() {
  return (
    <ScrollStack
      itemDistance={80}
      itemScale={0.02}
      itemStackDistance={20}
      stackPosition="15%"
      scaleEndPosition="8%"
      baseScale={0.92}
      blurAmount={2}
    >
      <ScrollStackItem>
        <SignalsSection />
      </ScrollStackItem>
      <ScrollStackItem>
        <WorkSection />
      </ScrollStackItem>
      <ScrollStackItem>
        <PrinciplesSection />
      </ScrollStackItem>
    </ScrollStack>
  )
}
