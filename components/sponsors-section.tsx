"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const gIcon = (domain: string) =>
  `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=256`

const sponsors = [
  { name: "gen.xyz", url: "https://gen.xyz", logo: gIcon("gen.xyz") },
  { name: "CodeCrafters", url: "https://codecrafters.io", logo: gIcon("codecrafters.io") },
  { name: "Incogni", url: "https://incogni.com", logo: gIcon("incogni.com") },
  { name: "Nexos AI", url: "https://nexos.ai", logo: gIcon("nexos.ai") },
  { name: "NordPass", url: "https://nordpass.com", logo: gIcon("nordpass.com") },
  { name: "NordProtect", url: "https://nordprotect.com", logo: gIcon("nordprotect.com") },
  { name: "NordVPN", url: "https://nordvpn.com/hackathons", logo: gIcon("nordvpn.com") },
  { name: "Saily", url: "https://saily.com", logo: gIcon("saily.com") },
  { name: "CleanShotX", url: "https://cleanshot.com/", logo: gIcon("cleanshot.com") },
  { name: "DBAcademy", url: "https://dbacademy.com/", logo: gIcon("dbacademy.com") },
  { name: "Interview Cake", url: "https://www.interviewcake.com/", logo: gIcon("interviewcake.com") },
]

export function SponsorsSection() {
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
        gsap.fromTo(
          gridRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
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

      {/* Sponsors Grid */}
      <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sponsors.map((sponsor) => (
          <SponsorCard key={sponsor.name} sponsor={sponsor} />
        ))}
      </div>
    </section>
  )
}

function SponsorCard({ sponsor }: { sponsor: { name: string; url: string; logo: string } }) {
  return (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative border border-border/40 p-6 flex flex-col items-center justify-center gap-4 hover:border-accent/60 hover:bg-accent/5 transition-all duration-300 min-h-[120px]"
    >
      <img
        src={sponsor.logo}
        alt={sponsor.name}
        width={48}
        height={48}
        className="w-12 h-12 object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300"
      />
      <span className="font-mono text-[10px] tracking-widest text-muted-foreground group-hover:text-accent transition-colors duration-300 text-center">
        {sponsor.name}
      </span>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 9L9 3M9 3H4M9 3V8" stroke="currentColor" strokeWidth="1.5" className="text-accent" />
        </svg>
      </div>
    </a>
  )
}
