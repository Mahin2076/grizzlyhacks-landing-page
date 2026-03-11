"use client"

import { useEffect, useRef } from "react"

export function CursorGlow() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const position = useRef({ x: 0, y: 0 })
  const targetPosition = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPosition.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      // Smooth follow with easing
      position.current.x += (targetPosition.current.x - position.current.x) * 0.1
      position.current.y += (targetPosition.current.y - position.current.y) * 0.1

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${position.current.x - 150}px, ${position.current.y - 150}px)`
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${targetPosition.current.x - 4}px, ${targetPosition.current.y - 4}px)`
      }

      requestAnimationFrame(animate)
    }

    window.addEventListener("mousemove", handleMouseMove)
    const animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <>
      {/* Glow effect */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-[300px] h-[300px] pointer-events-none z-40 hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.08) 0%, transparent 70%)",
          willChange: "transform",
        }}
      />
      {/* Small dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-accent/50 rounded-full pointer-events-none z-50 hidden md:block mix-blend-screen"
        style={{ willChange: "transform" }}
      />
    </>
  )
}
