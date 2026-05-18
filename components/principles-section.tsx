"use client"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { GlitchText } from "@/components/glitch-text"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const judges = [
  {
    name: "Andrea Zanon",
    title: "Data Science Manager",
    company: "JetBlue",
    photo: "/judges/AndreaZanonHeadshot.webp",
  },
  {
    name: "Swastik Ghosh",
    title: "Firmware Engineer",
    company: "Lenovo",
    photo: "/judges/IMG_2139.jpeg",
  },
  {
    name: "Prakshal Doshi",
    title: "Software Development Engineer",
    company: "Apple",
    photo: "/judges/prakhal.jpeg",
  },
  {
    name: "Bedil Karimov",
    title: "Senior Systems Engineer",
    company: "EPAM Systems",
    photo: "/judges/bedil.jpeg",
  },
  {
    name: "Shouvik Sharma",
    title: "Data Engineer",
    company: "Chime",
    photo: "/judges/shouvik.png",
  },
]

export function PrinciplesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const judgesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !judgesRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      const cards = judgesRef.current?.querySelectorAll("article")
      cards?.forEach((card, index) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="principles" className="relative py-24 pl-6 md:pl-28 pr-6 md:pr-12 bg-card">
      {/* Section header */}
      <div ref={headerRef} className="mb-20">
        <span className="font-mono text-[10px] tracking-[0.3em] text-accent">03 / panel</span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
          <GlitchText trigger="scroll">judges</GlitchText>
        </h2>
        <p className="mt-4 max-w-sm font-mono text-xs text-muted-foreground leading-relaxed">
          industry pros evaluating your projects.
        </p>
      </div>

      {/* Judges grid */}
      <div ref={judgesRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
        {judges.map((judge, index) => (
          <JudgeCard key={index} judge={judge} />
        ))}
      </div>
    </section>
  )
}

function JudgeCard({
  judge,
}: {
  judge: {
    name: string
    title: string
    company: string
    photo?: string | null
  }
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <article
      className={cn(
        "group relative border border-border/40 p-6 transition-all duration-500 cursor-pointer overflow-hidden hover:scale-[1.02]",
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
      <div className="relative z-10 flex gap-4 items-start">
        {judge.photo && (
          <div className="flex-shrink-0 w-24 h-24 overflow-hidden border border-border/40">
            <img
              src={judge.photo}
              alt={judge.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}
        <div className="flex-1">
          <h3
            className={cn(
              "font-[var(--font-bebas)] text-2xl md:text-3xl tracking-tight transition-colors duration-300",
              isHovered ? "text-accent" : "text-foreground",
            )}
          >
            {judge.name}
          </h3>
          <div className={cn("w-6 h-px my-3 transition-all duration-500", isHovered ? "bg-accent w-full" : "bg-border")} />
          <p className="font-mono text-[10px] text-muted-foreground leading-relaxed">
            {judge.title.toLowerCase()}
          </p>
          <p className="font-mono text-[10px] text-accent/80 mt-1 tracking-widest">
            {judge.company.toLowerCase()}
          </p>
        </div>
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
