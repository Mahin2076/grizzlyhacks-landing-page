import { HeroSection } from "@/components/hero-section"
import { SignalsSection } from "@/components/signals-section"
import { WorkSection } from "@/components/work-section"
import { PrinciplesSection } from "@/components/principles-section"

import { ScheduleSection } from "@/components/schedule-section"
import { DiscordSection } from "@/components/discord-section"
import { MomentsSection } from "@/components/moments-section"
import { ColophonSection } from "@/components/colophon-section"
import { SideNav } from "@/components/side-nav"

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <SideNav />
      <div className="grid-bg fixed inset-0 opacity-30" aria-hidden="true" />

      <div className="relative z-10">
        <HeroSection />
        <SignalsSection />
        <WorkSection />
        <PrinciplesSection />
        
        <ScheduleSection />
        <DiscordSection />
        <MomentsSection />
        <ColophonSection />
      </div>
    </main>
  )
}
