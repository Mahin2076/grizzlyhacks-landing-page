"use client"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { GlitchText } from "@/components/glitch-text"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { BitmapChevron } from "@/components/bitmap-chevron"

gsap.registerPlugin(ScrollTrigger)

const scheduleItems = [
  {
    period: "submissions",
    begins: "april 25, 8am",
    ends: "april 26, 8am",
  },
  {
    period: "judging",
    begins: "april 26, 8:15am",
    ends: "april 30, 8:45pm",
  },
  {
    period: "winners",
    begins: null,
    ends: "may 1, 6am",
  },
]

export function ScheduleSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      if (tableRef.current) {
        const rows = tableRef.current.querySelectorAll("[data-row]")
        gsap.fromTo(
          rows,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: tableRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="schedule"
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12"
    >
      {/* Section header */}
      <div ref={headerRef} className="mb-16 flex items-end justify-between">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-accent">
            06 / timeline
          </span>
          <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
            <GlitchText trigger="scroll">schedule</GlitchText>
          </h2>
        </div>
        <p className="hidden md:block font-mono text-[10px] tracking-widest text-muted-foreground">
          pst
        </p>
      </div>

      {/* Schedule table */}
      <div ref={tableRef}>
        {/* Table header */}
        <div className="grid grid-cols-3 gap-4 border-b border-border/40 pb-4 mb-2">
          <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground">
            period
          </span>
          <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground">
            begins
          </span>
          <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground">
            ends
          </span>
        </div>

        {/* Table rows */}
        {scheduleItems.map((item, index) => (
          <ScheduleRow key={index} item={item} />
        ))}
      </div>

      {/* Register CTA */}
      <div className="mt-16 flex items-center gap-8">
        <a
          href="https://grizzly-hacks-ii.devpost.com/?ref_feature=challenge&ref_medium=your-open-hackathons&ref_content=Upcoming"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 border border-foreground/20 px-6 py-3 font-mono text-xs tracking-widest text-foreground hover:border-accent hover:text-accent hover:scale-[1.02] transition-all duration-200"
        >
          <ScrambleTextOnHover text="register" as="span" duration={0.6} />
          <BitmapChevron className="transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
        </a>
        <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
          hs only
        </span>
      </div>
    </section>
  )
}

function ScheduleRow({
  item,
}: {
  item: { period: string; begins: string | null; ends: string | null }
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      data-row
      className={cn(
        "grid grid-cols-3 gap-4 py-5 border-b border-border/20 transition-all duration-300 cursor-default hover:translate-x-1",
        isHovered && "border-border/50",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "w-1.5 h-1.5 rounded-full transition-all duration-300",
            isHovered ? "bg-accent scale-125" : "bg-muted-foreground/30",
          )}
        />
        <span
          className={cn(
            "font-mono text-xs transition-colors duration-300",
            isHovered ? "text-accent" : "text-foreground/90",
          )}
        >
          {item.period}
        </span>
      </div>
      <span className="font-mono text-xs text-muted-foreground">
        {item.begins ?? "\u2014"}
      </span>
      <span className="font-mono text-xs text-muted-foreground">
        {item.ends ?? "\u2014"}
      </span>
    </div>
  )
}
