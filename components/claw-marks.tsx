"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export function ClawMarks({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const paths = svgRef.current.querySelectorAll("path")

    gsap.fromTo(
      paths,
      { strokeDashoffset: 300, opacity: 0 },
      {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        delay: 3.5,
        ease: "power3.out",
      },
    )
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Three diagonal claw scratch marks */}
      <path
        d="M 40 8 L 140 112"
        stroke="oklch(0.7 0.2 45)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="300"
        opacity="0"
      />
      <path
        d="M 70 5 L 175 115"
        stroke="oklch(0.7 0.2 45)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="300"
        opacity="0"
      />
      <path
        d="M 100 10 L 205 110"
        stroke="oklch(0.7 0.2 45)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="300"
        opacity="0"
      />
    </svg>
  )
}
