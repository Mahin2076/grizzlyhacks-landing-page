"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { GlitchText } from "@/components/glitch-text"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const leadDirector = {
  name: "Shreyan Mitra",
  role: "Lead Director",
}

const directors = [
  {
    name: "Mahin Bharatwaj",
    role: "Outreach Director",
  },
  {
    name: "Krish Kalra",
    role: "Operations Director",
  },
  {
    name: "Shlok Madhekar",
    role: "Tech Director",
  },
  {
    name: "Ishaan Chakrabarti",
    role: "Sponsorships Director",
  },
]

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const leadRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !gridRef.current) return

    const ctx = gsap.context(() => {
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
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      )

      if (leadRef.current) {
        gsap.fromTo(
          leadRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: leadRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      const cards = gridRef.current?.querySelectorAll("article")
      if (cards && cards.length > 0) {
        gsap.set(cards, { y: 60, opacity: 0 })
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="relative py-24 pl-6 md:pl-28 pr-6 md:pr-12 bg-card">
      {/* Section header */}
      <div ref={headerRef} className="mb-16 flex items-end justify-between">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-accent">02 / team</span>
          <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
            <GlitchText trigger="scroll">directors</GlitchText>
          </h2>
        </div>
        <p className="hidden md:block max-w-xs font-mono text-xs text-muted-foreground text-right leading-relaxed">
          organized by{" "}
          <a
            href="https://shreyanmitra5.github.io/calhighpythonclub/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-foreground transition-colors duration-200 underline underline-offset-2"
          >
            cal high python club
          </a>
        </p>
      </div>

      {/* Lead Director - featured full-width */}
      <div ref={leadRef} className="mb-6">
        <DirectorCard director={leadDirector} isLead />
      </div>

      {/* Other Directors grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {directors.map((director, index) => (
          <DirectorCard key={index} director={director} />
        ))}
      </div>
    </section>
  )
}

function DirectorCard({
  director,
  isLead = false,
}: {
  director: {
    name: string
    role: string
  }
  isLead?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <article
      className={cn(
        "group relative border border-border/40 p-6 flex transition-all duration-500 cursor-pointer overflow-hidden hover:scale-[1.02]",
        isLead ? "flex-row items-center justify-between" : "flex-col justify-between",
        isHovered && "border-accent/60",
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

      {/* Content */}
      <div className="relative z-10">
        <h3
          className={cn(
            "mt-2 font-[var(--font-bebas)] tracking-tight transition-colors duration-300",
            isLead ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl",
            isHovered ? "text-accent" : "text-foreground",
          )}
        >
          {director.name}
        </h3>
      </div>

      {/* Role */}
      <div className={cn("relative z-10", isLead ? "text-right" : "mt-4")}>
        <div
          className={cn(
            "h-px mb-3 transition-all duration-500",
            isLead ? "w-12 ml-auto" : "w-6",
            isHovered ? "bg-accent w-full" : "bg-border",
          )}
        />
        <p className="font-mono text-[10px] text-muted-foreground tracking-widest">
          {director.role.toLowerCase()}
        </p>
      </div>

      {/* Corner line */}
      <div
        className={cn(
          "absolute top-0 right-0 w-12 h-12 transition-all duration-500",
          isHovered ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="absolute top-0 right-0 w-full h-[1px] bg-accent" />
        <div className="absolute top-0 right-0 w-[1px] h-full bg-accent" />
      </div>
    </article>
  )
}
