"use client"

import { useEffect, useRef } from "react"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { SplitFlapText, SplitFlapMuteToggle, SplitFlapAudioProvider } from "@/components/split-flap-text"
import { AnimatedNoise } from "@/components/animated-noise"
import { BitmapChevron } from "@/components/bitmap-chevron"
import { StatsBanner } from "@/components/stats-banner"
import { GlitchText } from "@/components/glitch-text"
import { CountdownTimer } from "@/components/countdown-timer"
import Globe from "@/components/ui/Globe"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center pl-6 md:pl-28 pr-6 md:pr-12">
      <AnimatedNoise opacity={0.03} />

      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent animate-scan-line" />
      </div>

      {/* Technical corner markers */}
      <div className="absolute top-6 left-6 w-8 h-8 border-l border-t border-accent/30" />
      <div className="absolute top-6 right-6 w-8 h-8 border-r border-t border-accent/30" />
      <div className="absolute bottom-6 left-6 w-8 h-8 border-l border-b border-accent/30" />
      <div className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-accent/30" />

      {/* Left vertical labels */}
      <div className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2">
        <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground -rotate-90 origin-left block whitespace-nowrap animate-text-flicker">
          signal_03
        </span>
      </div>

      {/* Right side data indicator */}
      <div className="absolute right-4 md:right-6 top-1/3 hidden md:block">
        <div className="flex flex-col items-end gap-1">
          <div className="w-2 h-2 bg-accent/60 animate-pulse" />
          <div className="w-2 h-2 bg-accent/40 animate-pulse" style={{ animationDelay: "0.3s" }} />
          <div className="w-2 h-2 bg-accent/20 animate-pulse" style={{ animationDelay: "0.6s" }} />
        </div>
      </div>

      {/* Main content - Two column layout */}
      <div ref={contentRef} className="flex-1 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left column - Content */}
        <div className="space-y-8">
          <div>
            <SplitFlapAudioProvider>
              <div className="relative mb-6">
                <SplitFlapText text="GH HACKS III" speed={80} className="tracking-tight" />
              </div>
            </SplitFlapAudioProvider>
            
            <h2 className="font-[var(--font-bebas)] text-muted-foreground/80 text-[clamp(1.25rem,3.5vw,2.5rem)] tracking-wider animate-fade-in-up">
              <GlitchText trigger="scroll" className="hover:text-accent transition-colors">build</GlitchText>
              <span className="text-accent animate-pulse">.</span>{" "}
              <GlitchText trigger="scroll" className="hover:text-accent transition-colors">hack</GlitchText>
              <span className="text-accent animate-pulse" style={{ animationDelay: "0.2s" }}>.</span>{" "}
              <GlitchText trigger="scroll" className="hover:text-accent transition-colors">innovate</GlitchText>
              <span className="text-accent animate-pulse" style={{ animationDelay: "0.4s" }}>.</span>
            </h2>
          </div>

          <p className="max-w-lg font-mono text-sm text-muted-foreground/90 leading-relaxed tracking-wide animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            24hr online hackathon for high schoolers. april 25&ndash;26, 2026.
          </p>

          <div className="max-w-md">
            <CountdownTimer />
          </div>

          <div className="flex items-center gap-6 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <a
              href="https://grizzly-hacks-ii.devpost.com/?ref_feature=challenge&ref_medium=your-open-hackathons&ref_content=Upcoming"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 font-mono text-xs tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] animate-glow-pulse hover:scale-[1.02]"
            >
              <span className="relative z-10 flex items-center gap-3">
                <ScrambleTextOnHover text="register" as="span" duration={0.6} />
                <BitmapChevron className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-all duration-300" />
            </a>
            <a
              href="#signals"
              className="group inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground hover:text-accent transition-colors duration-300"
            >
              <span className="relative">
                learn more
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300" />
              </span>
            </a>
          </div>

          <StatsBanner />
        </div>

        {/* Right column - Globe */}
        <div className="flex flex-col items-center lg:items-end gap-6 animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <div className="animate-float">
            <Globe 
              baseColor="#f97316"
              markerColor="#ffffff"
              glowColor="#fb923c"
              className="shrink-0"
            />
          </div>
          <div className="flex items-center gap-2 font-mono text-sm text-foreground tracking-wider animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <span className="text-accent text-base animate-pulse">●</span>
            <span>participants worldwide</span>
          </div>
        </div>
      </div>

      {/* Floating info tag */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12">
        <div className="relative tech-corner border border-accent/20 bg-accent/5 px-4 py-2 font-mono text-[10px] tracking-widest text-muted-foreground backdrop-blur-sm animate-border-glow">
          <span className="text-accent/60 mr-2">//</span>v.03
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent animate-pulse" />
        </div>
      </div>

      {/* Bottom status bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-4 font-mono text-[9px] text-muted-foreground/50">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-green-500/60 rounded-full animate-pulse" />
          online
        </span>
        <span className="text-accent/30">|</span>
        <span className="text-accent/60">ready</span>
      </div>
    </section>
  )
}
