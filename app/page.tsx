import { HeroSection } from "@/components/hero-section"
import { StackedSections } from "@/components/stacked-sections"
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
        <StackedSections />
        <ScheduleSection />
        <DiscordSection />
        <MomentsSection />
        <ColophonSection />
      </div>
    </main>
  )
}
