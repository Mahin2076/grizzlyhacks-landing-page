"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const targetDate = new Date("2026-06-30T09:00:00-07:00").getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const distance = targetDate - now

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)
  }, [])

  if (!mounted) {
    return (
      <div className="grid grid-cols-4 gap-4 md:gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-full aspect-square" />
          </div>
        ))}
      </div>
    )
  }

  const timeUnits = [
    { value: timeLeft.days, label: "days" },
    { value: timeLeft.hours, label: "hours" },
    { value: timeLeft.minutes, label: "mins" },
    { value: timeLeft.seconds, label: "secs" },
  ]

  return (
    <div className="grid grid-cols-4 gap-4 md:gap-6">
      {timeUnits.map((unit, index) => (
        <CountdownUnit
          key={unit.label}
          value={unit.value}
          label={unit.label}
          delay={index * 0.1}
        />
      ))}
    </div>
  )
}

function CountdownUnit({
  value,
  label,
  delay,
}: {
  value: number
  label: string
  delay: number
}) {
  const [prevValue, setPrevValue] = useState(value)
  const [isFlipping, setIsFlipping] = useState(false)

  useEffect(() => {
    if (value !== prevValue) {
      setIsFlipping(true)
      const timer = setTimeout(() => {
        setPrevValue(value)
        setIsFlipping(false)
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [value, prevValue])

  return (
    <div
      className="flex flex-col items-center animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative w-full aspect-square border border-accent/30 bg-accent/5 flex items-center justify-center group hover:border-accent/60 transition-all duration-300">
        <div
          className={cn(
            "font-[var(--font-bebas)] text-[clamp(2rem,8vw,4rem)] text-accent transition-all duration-300",
            isFlipping && "scale-110 opacity-50"
          )}
        >
          {String(value).padStart(2, "0")}
        </div>
        
        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-all duration-300" />
        
        <div className="absolute top-0 right-0 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute top-0 right-0 w-full h-[1px] bg-accent" />
          <div className="absolute top-0 right-0 w-[1px] h-full bg-accent" />
        </div>
      </div>
      
      <span className="mt-3 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  )
}
