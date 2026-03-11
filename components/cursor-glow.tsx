"use client"

import { useEffect, useState } from "react"

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      className="fixed w-64 h-64 pointer-events-none z-40 hidden md:block transition-transform duration-100 ease-out"
      style={{
        left: position.x - 128,
        top: position.y - 128,
        background: "radial-gradient(circle, rgba(249, 115, 22, 0.06) 0%, transparent 70%)",
      }}
    />
  )
}
