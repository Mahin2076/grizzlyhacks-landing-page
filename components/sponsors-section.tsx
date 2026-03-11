"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"

gsap.registerPlugin(ScrollTrigger)

const sponsors = [
  {
    name: "gen.xyz",
    logo: "/sponsors/genxyz.png",
    url: "https://gen.xyz",
  },
  {
    name: "CodeCrafters",
    logo: "/sponsors/codecrafters.png",
    url: "https://codecrafters.io",
  },
  {
    name: "Incogni",
    logo: "/sponsors/incogni-logo-2.jpeg",
    url: "https://incogni.com",
  },
  {
    name: "Nexos AI",
    logo: "/sponsors/nexos-ai-logo.png",
    url: "https://nexos.ai",
  },
  {
    name: "NordPass",
    logo: "/sponsors/nordpass-logo.png",
    url: "https://nordpass.com",
  },
  {
    name: "NordProtect",
    logo: "/sponsors/nordprotect-logo.png",
    url: "https://nordprotect.com",
  },
  {
    name: "NordVPN",
    logo: "/sponsors/nordvpn-logo.png",
    url: "https://nordvpn.com",
  },
  {
    name: "Saily",
    logo: "/sponsors/saily-logo.png",
    url: "https://saily.com",
  },
  {
    name: "CleanShotX",
    logo: "/sponsors/CleanShot-X-logo.png",
    url: "https://cleanshot.com/",
  },
  {
    name: "MeDo",
    logo: "/sponsors/logo-en.CDvtFlIe.png",
    url: "https://medo.dev/",
  },
  {
    name: "Interview Cake",
    logo: "/sponsors/interview-cake.jpg",
    url: "https://www.interviewcake.com/",
  },

]

export function SponsorsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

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

      if (carouselRef.current) {
        gsap.fromTo(
          carouselRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: carouselRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const goTo = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % sponsors.length)
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + sponsors.length) % sponsors.length)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="sponsors"
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12"
    >
      {/* Section header */}
      <div ref={headerRef} className="mb-16 flex items-end justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            04 / Partners
          </span>
          <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
            OUR SPONSORS
          </h2>
        </div>
        <p className="hidden md:block max-w-xs font-mono text-xs text-muted-foreground text-right leading-relaxed">
          Grizzly Hacks II is made possible by our generous sponsors.
        </p>
      </div>

      {/* Carousel */}
      <div ref={carouselRef}>
        {/* Carousel viewport */}
        <div className="relative border border-border/40 overflow-hidden">
          <div className="flex items-center justify-center py-16 md:py-24 px-8 min-h-[280px]">
            {sponsors.map((sponsor, index) => (
              <a
                key={sponsor.name}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-500 hover:opacity-80",
                  index === activeIndex
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none",
                )}
                aria-label={`Visit ${sponsor.name}`}
              >
                <div className="rounded-md bg-white/90 px-10 py-8 shadow-sm">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    width={200}
                    height={200}
                    className="object-contain max-h-[160px] w-auto"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Nav arrows */}
          <button
            onClick={goPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-border/40 bg-background/80 text-muted-foreground hover:text-foreground hover:border-accent transition-all duration-300"
            aria-label="Previous sponsor"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <button
            onClick={goNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-border/40 bg-background/80 text-muted-foreground hover:text-foreground hover:border-accent transition-all duration-300"
            aria-label="Next sponsor"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        {/* Indicator dots + sponsor name */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {sponsors.map((sponsor, index) => (
              <button
                key={sponsor.name}
                onClick={() => goTo(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  index === activeIndex
                    ? "w-8 bg-accent"
                    : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60",
                )}
                aria-label={`Go to ${sponsor.name}`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {sponsors[activeIndex].name}
          </span>
        </div>
      </div>
    </section>
  )
}
