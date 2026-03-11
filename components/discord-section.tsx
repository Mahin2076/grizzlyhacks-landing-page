"use client"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { BitmapChevron } from "@/components/bitmap-chevron"
import { GlitchText } from "@/components/glitch-text"

gsap.registerPlugin(ScrollTrigger)

export function DiscordSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="discord"
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12"
    >
      <div
        ref={contentRef}
        className={cn(
          "relative border transition-all duration-500 overflow-hidden",
          isHovered ? "border-accent/60" : "border-border/40",
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background layer */}
        <div
          className={cn(
            "absolute inset-0 bg-accent/5 transition-opacity duration-500",
            isHovered ? "opacity-100" : "opacity-0",
          )}
        />

        <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {/* Left content */}
          <div className="max-w-lg">
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent">
              required
            </span>
            <h2 className="mt-4 font-[var(--font-bebas)] text-4xl md:text-5xl lg:text-6xl tracking-tight">
              <GlitchText trigger="scroll">join discord</GlitchText>
            </h2>
            <p className="mt-6 font-mono text-xs text-muted-foreground leading-relaxed">
              mandatory for prize eligibility. announcements, mentors, and team formation happen here.
            </p>
            
            {/* Discord stats */}
            <div className="mt-8 flex gap-8">
              <div>
                <div className="font-[var(--font-bebas)] text-2xl text-accent">500+</div>
                <div className="font-mono text-[10px] text-muted-foreground">members</div>
              </div>
              <div>
                <div className="font-[var(--font-bebas)] text-2xl text-accent">24/7</div>
                <div className="font-mono text-[10px] text-muted-foreground">support</div>
              </div>
              <div>
                <div className="font-[var(--font-bebas)] text-2xl text-accent">50+</div>
                <div className="font-mono text-[10px] text-muted-foreground">mentors</div>
              </div>
            </div>
          </div>

          {/* Right CTAs */}
          <div className="flex-shrink-0 flex flex-col gap-3">
            <a
              href="https://discord.com/invite/umEDMD7j2v"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-foreground/20 px-6 py-3 font-mono text-xs tracking-widest text-foreground hover:border-accent hover:text-accent hover:scale-[1.02] transition-all duration-200"
            >
              <ScrambleTextOnHover text="join" as="span" duration={0.6} />
              <BitmapChevron className="transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
            </a>
            <a
              href="https://grizzly-hacks-ii.devpost.com/?ref_feature=challenge&ref_medium=your-open-hackathons&ref_content=Upcoming"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-accent/40 px-6 py-3 font-mono text-xs tracking-widest text-accent hover:border-accent hover:bg-accent/10 hover:scale-[1.02] transition-all duration-200"
            >
              <ScrambleTextOnHover text="register" as="span" duration={0.6} />
              <BitmapChevron className="transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
            </a>
          </div>
        </div>

        {/* Corner line */}
        <div
          className={cn(
            "absolute top-0 right-0 w-16 h-16 transition-all duration-500",
            isHovered ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="absolute top-0 right-0 w-full h-[1px] bg-accent" />
          <div className="absolute top-0 right-0 w-[1px] h-full bg-accent" />
        </div>
      </div>
    </section>
  )
}
