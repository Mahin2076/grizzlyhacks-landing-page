"use client"

import { useEffect, useRef } from "react"
import { CountUp } from "@/components/count-up"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function StatsBanner() {
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!statsRef.current) return

    const ctx = gsap.context(() => {
      const stats = statsRef.current?.querySelectorAll(".stat-item")
      if (!stats) return

      gsap.fromTo(
        stats,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, statsRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={statsRef}
      className="relative mt-16 flex flex-col md:flex-row gap-6 max-w-2xl"
    >
      {/* Tech decoration */}
      <div className="absolute -top-3 left-0 font-mono text-[8px] text-accent/40 tracking-widest">
        DATA_STREAM_01
      </div>
      {/* Participants Stat */}
      <div className="stat-item group relative flex-1 border-l-2 border-accent/60 bg-gradient-to-r from-accent/10 to-transparent pl-6 py-4 hover:from-accent/15 transition-all duration-500">
        <div className="relative z-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent/80 mb-1">
            total participants
          </div>
          <div className="font-[var(--font-bebas)] text-4xl md:text-5xl tracking-tight text-foreground">
            <CountUp end={602} duration={2} /><span className="text-accent">+</span>
          </div>
          <div className="font-mono text-[9px] text-muted-foreground/60 mt-1">across GH summer, fall, II & III</div>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent" />

      {/* Prize Pool Stat */}
      <div className="stat-item group relative flex-1 border-l-2 border-accent/60 bg-gradient-to-r from-accent/10 to-transparent pl-6 py-4 hover:from-accent/15 transition-all duration-500">
        <div className="relative z-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent/80 mb-1">
            total prizes awarded
          </div>
          <div className="font-[var(--font-bebas)] text-4xl md:text-5xl tracking-tight text-foreground">
            $<CountUp end={88642} duration={2.5} /><span className="text-accent">+</span>
          </div>
          <div className="font-mono text-[9px] text-muted-foreground/60 mt-1">across GH summer, fall, II & III</div>
        </div>
      </div>
    </div>
  )
}
