"use client"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const moments = [
  {
    src: "/moments/moment-1.jpg",
    alt: "Participant coding at Grizzly Hacks Fall 2025 with dual monitor setup",
    caption: "Late-night hacking session",
  },
  {
    src: "/moments/moment-2.jpg",
    alt: "Full desk setup at Grizzly Hacks Fall 2025 with PC and awards",
    caption: "Battle stations ready",
  },
  {
    src: "/moments/moment-3.jpg",
    alt: "Participant setup with laptop, monitor, and mechanical keyboard at Grizzly Hacks Fall 2025",
    caption: "Code meets creativity",
  },
]

export function MomentsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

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

      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll("[data-moment]")
        gsap.fromTo(
          items,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="moments"
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12"
    >
      {/* Section header */}
      <div ref={headerRef} className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            Memories
          </span>
          <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
            GRIZZLY HACKS FALL 2025
          </h2>
        </div>
        <p className="max-w-sm font-mono text-xs text-muted-foreground leading-relaxed text-right">
          Moments captured from our previous hackathon. Real setups, real hackers, real innovation.
        </p>
      </div>

      {/* Photo grid - editorial masonry-style layout */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
        {/* Large featured image */}
        <div data-moment className="md:col-span-7">
          <MomentCard moment={moments[0]} featured />
        </div>

        {/* Stacked right column */}
        <div className="md:col-span-5 flex flex-col gap-4 md:gap-6">
          <div data-moment>
            <MomentCard moment={moments[1]} />
          </div>
          <div data-moment>
            <MomentCard moment={moments[2]} />
          </div>
        </div>
      </div>
    </section>
  )
}

function MomentCard({
  moment,
  featured = false,
}: {
  moment: { src: string; alt: string; caption: string }
  featured?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "group relative overflow-hidden border transition-all duration-500",
        isHovered ? "border-accent/60" : "border-border/40",
        featured ? "aspect-[4/3]" : "aspect-[16/10]",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <Image
        src={moment.src}
        alt={moment.alt}
        fill
        className={cn(
          "object-cover transition-all duration-700",
          isHovered ? "scale-105 brightness-75" : "scale-100 brightness-50",
        )}
        sizes={featured ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 42vw"}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

      {/* Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <div
          className={cn(
            "w-8 h-px mb-3 transition-all duration-500",
            isHovered ? "bg-accent w-16" : "bg-foreground/40",
          )}
        />
        <p className={cn(
          "font-mono text-xs uppercase tracking-widest transition-colors duration-300",
          isHovered ? "text-accent" : "text-foreground/80",
        )}>
          {moment.caption}
        </p>
      </div>

      {/* Corner accent */}
      <div
        className={cn(
          "absolute top-0 right-0 w-16 h-16 transition-all duration-500",
          isHovered ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="absolute top-0 right-0 w-full h-[1px] bg-accent" />
        <div className="absolute top-0 right-0 w-[1px] h-full bg-accent" />
      </div>

      {/* Index marker */}
      <div className="absolute top-4 left-4">
        <span className={cn(
          "font-mono text-[10px] uppercase tracking-widest transition-colors duration-300",
          isHovered ? "text-accent" : "text-foreground/40",
        )}>
          Fall 2025
        </span>
      </div>
    </div>
  )
}
