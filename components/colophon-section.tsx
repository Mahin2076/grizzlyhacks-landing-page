"use client"

import { useRef, useEffect } from "react"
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
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">08 / About</span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">ABOUT GRIZZLY HACKS</h2>
      </div>

      {/* 501(c)(3) Mission block */}
      <div ref={missionRef} className="mb-16 border border-border/40 p-8 md:p-12">
        <div className="mb-6">
          <h3 className="font-[var(--font-bebas)] text-2xl md:text-3xl tracking-tight">
            A 501(c)(3) Nonprofit Organization
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-accent">
            Founded by{" "}
            <a
              href="https://shreyanmitra5.github.io/calhighpythonclub/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground transition-colors duration-200"
            >
              Cal High Python Club
            </a>
          </p>
        </div>
        <p className="max-w-2xl font-mono text-sm text-muted-foreground leading-relaxed">
          Grizzly Hacks is a registered 501(c)(3) nonprofit organization founded by the{" "}
          <a
            href="https://shreyanmitra5.github.io/calhighpythonclub/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-2 hover:text-foreground transition-colors duration-200"
          >
            California High School Python Club
          </a>
          . Now in its fourth hackathon, Grizzly Hacks II continues the mission of empowering student builders, fostering innovation, and making technology education accessible to high school students across California and beyond.
        </p>
      </div>

      {/* Multi-column layout */}
      <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
        {/* Event */}
        <div className="col-span-1">
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Event</h4>
          <ul className="space-y-2">
            <li className="font-mono text-xs text-foreground/80">Grizzly Hacks II</li>
            <li className="font-mono text-xs text-foreground/80">Feb 21 &ndash; 22, 2026</li>
            <li className="font-mono text-xs text-foreground/80">Online</li>
          </ul>
        </div>

        {/* Stack */}
        <div className="col-span-1">
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Stack</h4>
          <ul className="space-y-2">
            <li className="font-mono text-xs text-foreground/80">Next.js</li>
            <li className="font-mono text-xs text-foreground/80">Tailwind CSS</li>
            <li className="font-mono text-xs text-foreground/80">Vercel</li>
          </ul>
        </div>

        {/* Organization */}
        <div className="col-span-1">
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Organization</h4>
          <ul className="space-y-2">
            <li className="font-mono text-xs text-foreground/80">Grizzly Hacks</li>
            <li>
              <a
                href="https://shreyanmitra5.github.io/calhighpythonclub/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Cal High Python Club
              </a>
            </li>
            <li className="font-mono text-xs text-foreground/80">501(c)(3)</li>
          </ul>
        </div>

        {/* Links */}
        <div className="col-span-1">
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Links</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="https://grizzlyhacks.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                grizzlyhacks.com
              </a>
            </li>
            <li>
              <a
                href="https://grizzly-hacks-ii.devpost.com/?ref_feature=challenge&ref_medium=your-open-hackathons&ref_content=Upcoming"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Devpost
              </a>
            </li>
            <li>
              <a
                href="/grizzly-hacks-fall-2025"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Grizzly Hacks Fall 2025
              </a>
            </li>
          </ul>
        </div>

        {/* Connect */}
        <div className="col-span-1">
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Connect</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="https://www.linkedin.com/company/grizzly-hacks/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="mailto:grizzlyhacksteam@gmail.com"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                grizzlyhacksteam@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://discord.com/invite/umEDMD7j2v"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Discord
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright */}
      <div
        ref={footerRef}
        className="mt-24 pt-8 border-t border-border/20 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
          &copy; 2026 Grizzly Hacks. A 501(c)(3) nonprofit. All rights reserved.
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">Founded by the Cal High Python Club.</p>
      </div>
    </section>
  )
}
