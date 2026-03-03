"use client"

import { useState, useEffect } from "react"

interface TypewriterTextProps {
  text: string
  delay?: number
  className?: string
  onComplete?: () => void
}

export function TypewriterText({ text, delay = 40, className = "", onComplete }: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayed((prev) => prev + text[index])
        setIndex((prev) => prev + 1)
      }, delay)
      return () => clearTimeout(timer)
    } else {
      onComplete?.()
    }
  }, [index, text, delay, onComplete])

  return (
    <span className={className}>
      {displayed}
      {index < text.length && <span className="animate-typewriter-cursor text-accent">|</span>}
    </span>
  )
}


