"use client"

import { useState, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"

interface GlitchTextProps {
  children: string
  className?: string
  glitchChars?: string
  speed?: number
  trigger?: "hover" | "loop" | "scroll"
}

export function GlitchText({
  children,
  className,
  glitchChars = "!<>-_\\/[]{}—=+*^?#________",
  speed = 30,
  trigger = "hover",
}: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(children)
  const [isGlitching, setIsGlitching] = useState(trigger === "loop")

  const glitch = useCallback(() => {
    let iteration = 0
    const originalText = children

    const interval = setInterval(() => {
      setDisplayText(
        originalText
          .split("")
          .map((char, index) => {
            if (index < iteration) {
              return originalText[index]
            }
            return glitchChars[Math.floor(Math.random() * glitchChars.length)]
          })
          .join("")
      )

      if (iteration >= originalText.length) {
        clearInterval(interval)
      }

      iteration += 1 / 3
    }, speed)

    return () => clearInterval(interval)
  }, [children, glitchChars, speed])

  useEffect(() => {
    if (trigger === "loop") {
      const cleanup = glitch()
      const loopInterval = setInterval(() => {
        glitch()
      }, 3000)

      return () => {
        cleanup()
        clearInterval(loopInterval)
      }
    }
  }, [trigger, glitch])

  useEffect(() => {
    if (trigger === "scroll") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            glitch()
          }
        },
        { threshold: 0.5 }
      )

      const element = document.querySelector(`[data-glitch="${children}"]`)
      if (element) observer.observe(element)

      return () => observer.disconnect()
    }
  }, [trigger, glitch, children])

  const handleMouseEnter = () => {
    if (trigger === "hover") {
      glitch()
    }
  }

  return (
    <span
      className={cn("inline-block", className)}
      onMouseEnter={handleMouseEnter}
      data-glitch={children}
    >
      {displayText}
    </span>
  )
}
