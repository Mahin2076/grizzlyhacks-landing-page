"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface TextRevealProps {
  children: string
  className?: string
  delay?: number
  stagger?: number
}

export function TextReveal({ children, className, delay = 0, stagger = 0.03 }: TextRevealProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay * 1000)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  const words = children.split(" ")

  return (
    <span ref={ref} className={cn("inline", className)}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block overflow-hidden">
          <span
            className={cn(
              "inline-block transition-transform duration-700 ease-out",
              isVisible ? "translate-y-0" : "translate-y-full"
            )}
            style={{
              transitionDelay: `${wordIndex * stagger}s`,
            }}
          >
            {word}
            {wordIndex < words.length - 1 && "\u00A0"}
          </span>
        </span>
      ))}
    </span>
  )
}

interface CharRevealProps {
  children: string
  className?: string
  delay?: number
}

export function CharReveal({ children, className, delay = 0 }: CharRevealProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay * 1000)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  return (
    <span ref={ref} className={cn("inline", className)}>
      {children.split("").map((char, i) => (
        <span
          key={i}
          className={cn(
            "inline-block transition-all duration-500",
            isVisible ? "opacity-100 blur-0 translate-y-0" : "opacity-0 blur-sm translate-y-2"
          )}
          style={{
            transitionDelay: `${i * 0.02}s`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  )
}
