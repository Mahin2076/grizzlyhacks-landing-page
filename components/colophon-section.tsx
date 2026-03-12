"use client"

import { useRef, useEffect } from "react"
import { GlitchText } from "@/components/glitch-text"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function ColophonSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const missionRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (headerRef.current) {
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
      }

      if (missionRef.current) {
        gsap.from(missionRef.current, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      }

      if (gridRef.current) {
        const columns = gridRef.current.querySelectorAll(":scope > div")
        gsap.from(columns, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      }

      if (footerRef.current) {
        gsap.from(footerRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="colophon"
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12 border-t border-border/30"
    >
      {/* Section header */}
      <div ref={headerRef} className="mb-16">
        <span className="font-mono text-[10px] tracking-[0.3em] text-accent">08 / about</span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
          <GlitchText trigger="scroll">grizzly hacks</GlitchText>
        </h2>
      </div>

      {/* 501(c)(3) Mission block */}
      <div ref={missionRef} className="mb-16 border border-border/40 p-6 md:p-10 hover:border-accent/40 transition-all duration-300">
        <div className="mb-4">
          <h3 className="font-[var(--font-bebas)] text-2xl md:text-3xl tracking-tight">
            501(c)(3) nonprofit
          </h3>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-accent">
            by{" "}
            <a
              href="https://shreyanmitra5.github.io/calhighpythonclub/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground transition-colors duration-200"
            >
              cal high python club
            </a>
          </p>
        </div>
        <p className="max-w-xl font-mono text-xs text-muted-foreground leading-relaxed">
          empowering student builders and making tech education accessible to high schoolers.
        </p>
      </div>

      {/* Multi-column layout */}
      <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-10">
        {/* Event */}
        <div className="col-span-1 group">
          <h4 className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground mb-3 group-hover:text-accent transition-colors duration-300">event</h4>
          <ul className="space-y-1.5">
            <li className="font-mono text-[10px] text-foreground/80">grizzly hacks III</li>
            <li className="font-mono text-[10px] text-foreground/80">april 25&ndash;26, 2026</li>
            <li className="font-mono text-[10px] text-foreground/80">online</li>
          </ul>
        </div>

        {/* Stack */}
        <div className="col-span-1 group">
          <h4 className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground mb-3 group-hover:text-accent transition-colors duration-300">stack</h4>
          <ul className="space-y-1.5">
            <li className="font-mono text-[10px] text-foreground/80">next.js</li>
            <li className="font-mono text-[10px] text-foreground/80">tailwind</li>
            <li className="font-mono text-[10px] text-foreground/80">vercel</li>
          </ul>
        </div>

        {/* Organization */}
        <div className="col-span-1 group">
          <h4 className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground mb-3 group-hover:text-accent transition-colors duration-300">org</h4>
          <ul className="space-y-1.5">
            <li className="font-mono text-[10px] text-foreground/80">grizzly hacks</li>
            <li>
              <a
                href="https://shreyanmitra5.github.io/calhighpythonclub/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                python club
              </a>
            </li>
            <li className="font-mono text-[10px] text-foreground/80">501(c)(3)</li>
          </ul>
        </div>

        {/* Links */}
        <div className="col-span-1 group">
          <h4 className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground mb-3 group-hover:text-accent transition-colors duration-300">links</h4>
          <ul className="space-y-1.5">
            <li>
              <a
                href="https://grizzlyhacks.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                site
              </a>
            </li>
            <li>
              <a
                href="https://grizzly-hacks-ii.devpost.com/?ref_feature=challenge&ref_medium=your-open-hackathons&ref_content=Upcoming"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                devpost
              </a>
            </li>
            <li>
              <a
                href="/grizzly-hacks-fall-2025"
                className="font-mono text-[10px] text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                fall 2025
              </a>
            </li>
          </ul>
        </div>

        {/* Connect */}
        <div className="col-span-1 group">
          <h4 className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground mb-3 group-hover:text-accent transition-colors duration-300">connect</h4>
          <ul className="space-y-1.5">
            <li>
              <a
                href="https://www.linkedin.com/company/grizzly-hacks/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                linkedin
              </a>
            </li>
            <li>
              <a
                href="mailto:grizzlyhacksteam@gmail.com"
                className="font-mono text-[10px] text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                email
              </a>
            </li>
            <li>
              <a
                href="https://discord.com/invite/umEDMD7j2v"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                discord
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright */}
      <div
        ref={footerRef}
        className="mt-20 pt-6 border-t border-border/20 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
      >
        <p className="font-mono text-[9px] text-muted-foreground tracking-widest">
          &copy; 2026 grizzly hacks
        </p>
        <p className="font-mono text-[9px] text-muted-foreground">501(c)(3) nonprofit</p>
      </div>
    </section>
  )
}
