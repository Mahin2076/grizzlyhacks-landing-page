import { HeroSection } from "@/components/hero-section"
import { StackedSections } from "@/components/stacked-sections"
import { ScheduleSection } from "@/components/schedule-section"
import { DiscordSection } from "@/components/discord-section"
import { MomentsSection } from "@/components/moments-section"
import { ColophonSection } from "@/components/colophon-section"
import { SideNav } from "@/components/side-nav"
import { ParticleField } from "@/components/particle-field"
import { CursorGlow } from "@/components/cursor-glow"
import { TechMarquee } from "@/components/tech-marquee"

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <ParticleField />
      <CursorGlow />
      <SideNav />
      <div className="grid-bg fixed inset-0 opacity-20" aria-hidden="true" />

      <div className="relative z-10">
        <HeroSection />
        <TechMarquee />
        <StackedSections />
        <ScheduleSection />
        <MomentsSection />
        <DiscordSection />
        <ColophonSection />
      </div>
    </main>
  )
}
