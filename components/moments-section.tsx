"use client"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { GlitchText } from "@/components/glitch-text"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const gh3Moments = [
  {
    src: "/gallery/gh3-photo1.png",
    alt: "Grizzly Hacks III setup",
    caption: "dual monitor mode",
  },
  {
    src: "/gallery/gh3-photo2.png",
    alt: "Grizzly Hacks III project",
    caption: "lifequest live",
  },
  {
    src: "/gallery/gh3-photo3.jpg",
    alt: "Grizzly Hacks III hacking",
    caption: "deep in the zone",
  },
]

const fall2025Moments = [
  {
    src: "/fall-2025/20250706_124541 (1).webp",
    alt: "Grizzly Hacks Fall 2025 event",
    caption: "fall 2025 vibes",
  },
  {
    src: "/fall-2025/20251122_194137 (1).webp",
    alt: "Grizzly Hacks Fall 2025 participants",
    caption: "building together",
  },
  {
    src: "/fall-2025/IMG_0866.webp",
    alt: "Grizzly Hacks Fall 2025 moments",
    caption: "innovation in action",
  },
]

const ghIIMoments = [
  {
    src: "/gh-ii/20260222_165353.webp",
    alt: "GH Hacks II event",
    caption: "gh ii memories",
  },
  {
    src: "/gh-ii/IMG_0751.webp",
    alt: "GH Hacks II participants",
    caption: "hacking together",
  },
  {
    src: "/gh-ii/setup_image.webp",
    alt: "GH Hacks II setup",
    caption: "ready to code",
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
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12 space-y-24"
    >
      {/* GH III Section */}
      <div>
        <div ref={headerRef} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent">
              memories
            </span>
            <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
              <GlitchText trigger="scroll">grizzly hacks iii</GlitchText>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-xs text-muted-foreground leading-relaxed md:text-right">
            the hackers showed up.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {gh3Moments.map((moment, idx) => (
            <div key={idx} data-moment>
              <MomentCard moment={moment} />
            </div>
          ))}
        </div>
      </div>

      {/* GH II Section */}
      <div>
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent">
              throwback
            </span>
            <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
              <a 
                href="https://grizzly-hacks-ii.devpost.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-300"
              >
                <GlitchText trigger="scroll">gh hacks ii</GlitchText>
              </a>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-xs text-muted-foreground leading-relaxed md:text-right">
            where it all began.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {ghIIMoments.map((moment, idx) => (
            <div key={idx} data-moment>
              <MomentCard moment={moment} />
            </div>
          ))}
        </div>
      </div>

      {/* Fall 2025 Section */}
      <div>
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent">
              memories
            </span>
            <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
              <a 
                href="https://grizzly-hacks-fall-2025.devpost.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-300"
              >
                <GlitchText trigger="scroll">fall 2025</GlitchText>
              </a>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-xs text-muted-foreground leading-relaxed md:text-right">
            real setups. real innovation.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {fall2025Moments.map((moment, idx) => (
            <div key={idx} data-moment>
              <MomentCard moment={moment} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MomentCard({
  moment,
}: {
  moment: { src: string; alt: string; caption: string }
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "group relative overflow-hidden border transition-all duration-500 hover:scale-[1.02]",
        isHovered ? "border-accent/60" : "border-border/40",
        "aspect-square",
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
          isHovered ? "scale-105 brightness-100" : "scale-100 brightness-90",
        )}
        sizes="(max-width: 768px) 50vw, 33vw"
      />

      {/* Gradient overlay - lighter */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />

      {/* Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
        <div
          className={cn(
            "w-6 h-px mb-2 transition-all duration-500",
            isHovered ? "bg-accent w-12" : "bg-foreground/40",
          )}
        />
        <p className={cn(
          "font-mono text-[10px] tracking-widest transition-colors duration-300",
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
    </div>
  )
}
