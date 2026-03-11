"use client"

import { Marquee } from "@/components/marquee"

const techItems = [
  "react",
  "next.js",
  "python",
  "tensorflow",
  "node.js",
  "typescript",
  "rust",
  "go",
  "swift",
  "kotlin",
  "flutter",
  "firebase",
  "aws",
  "vercel",
  "figma",
  "ai/ml",
]

export function TechMarquee() {
  return (
    <div className="relative py-8 border-y border-border/20 bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
      
      <Marquee speed={30} pauseOnHover className="[--gap:3rem]">
        {techItems.map((item, i) => (
          <span
            key={i}
            className="font-mono text-sm text-muted-foreground/60 hover:text-accent transition-colors duration-300 cursor-default flex items-center gap-3"
          >
            <span className="w-1.5 h-1.5 bg-accent/40 rounded-full" />
            {item}
          </span>
        ))}
      </Marquee>
    </div>
  )
}
