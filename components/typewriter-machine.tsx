

"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, useAnimation } from "framer-motion"

interface TypewriterMachineProps {
  lines: string[]
}

export function TypewriterMachine({ lines }: TypewriterMachineProps) {
  const text = lines.join("\n")

  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [activeKey, setActiveKey] = useState<string | null>(null)

  const tailControls = useAnimation()

  /* ------------------------------
     Helpers
  ------------------------------ */
  const mapCharToKey = (char: string) => {
    if (char === " ") return " "
    if (char === "\n") return null
    return char.toUpperCase()
  }

  const typeNextChar = useCallback(() => {
    if (currentIndex < text.length) {
      const char = text[currentIndex]
      const mappedKey = mapCharToKey(char)

      setDisplayedText((prev) => prev + char)
      setCurrentIndex((prev) => prev + 1)
      setActiveKey(mappedKey)

      setTimeout(() => setActiveKey(null), 100)
    }
  }, [currentIndex, text])

  useEffect(() => {
    if (currentIndex < text.length) {
      const delay =
        text[currentIndex] === "\n" ? 250 : Math.random() * 50 + 25
      const timer = setTimeout(typeNextChar, delay)
      return () => clearTimeout(timer)
    }
  }, [currentIndex, text, typeNextChar])

  /* ------------------------------
     Tail animation
  ------------------------------ */
  useEffect(() => {
    tailControls.start({
      rotateZ: [-6, 3, -3],
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut",
      },
    })

    const timeout = setTimeout(() => {
      tailControls.stop()
      tailControls.set({ rotateZ: 0 })
    }, 20000)

    return () => clearTimeout(timeout)
  }, [tailControls])

  /* ------------------------------
     Real keyboard sync (optional but 🔥)
  ------------------------------ */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key === " " ? " " : e.key.toUpperCase()
      setActiveKey(key)
      setTimeout(() => setActiveKey(null), 80)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  /* ------------------------------
     Keyboard layout
  ------------------------------ */
  const keyRows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"],
  ]

  return (
    <div className="flex flex-col items-center w-full max-w-[460px select-none">
      {/* Paper */}
      <div className="relative w-full z-10 px-4">
        <div
          className="mx-auto w-[280px sm:w-[320px] md:w-[380px min-h-[140px rounded-t-sm overflow-hidden animate-paper-unroll"
          style={{
            background:
              "linear-gradient(180deg, #d4c4b0 0%, #ede4d6 6%, #ede4d6 100%)",
            boxShadow:
              "2px 2px 10px rgba(0,0,0,0.12), inset 0 0 30px rgba(0,0,0,0.02)",
          }}
        >
          <div className="p-5 md:p-7 paper-texture">
            <pre className="font-sans text-foreground text-xs sm:text-sm md:text-base leading-relaxed whitespace-pre-wrap wrap-break-word">
              {displayedText}
              {currentIndex < text.length && (
                <span className="animate-typewriter-cursor text-accent font-bold">
                  |
                </span>
              )}
            </pre>
          </div>
        </div>
        <div className="mx-auto w-[280px sm:w-[320px] md:w-[380px h-2 bg-linear-to-b from-kraft/30 to-transparent" />
      </div>

      {/* Typewriter body */}
      <div className="relative -mt-1 z-20 w-full">
        {/* Roller */}
        <div className="mx-auto w-[300px sm:w-[340px md:w-[420px">
          <div className="flex items-center justify-center">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-typewriter-dark shadow-md border-2 border-foreground/20" />
            <div className="flex-1 h-6 sm:h-8 mx-2 rounded-full bg-linear-to-b from-typewriter-dark to-foreground/80 shadow-inner" />
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-typewriter-dark shadow-md border-2 border-foreground/20" />
          </div>
          <div className="h-1.5 bg-linear-to-b from-foreground/30 to-foreground/10 rounded-sm mx-4 mt-1" />
        </div>

        {/* Guide */}
        <div className="mx-auto w-280px sm:w-[320px] md:w-400px mt-1">
          <div className="h-5 sm:h-6 bg-typewriter-pink rounded-t-xl relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 sm:w-16 h-3 sm:h-4 bg-foreground/10 rounded-full" />
            </div>
          </div>
        </div>

        {/* Main body */}
        <div
          className="mx-auto w-300px sm:w-90 md:w-110 rounded-b-2xl pt-2 pb-4 px-3 sm:px-4"
          style={{
            background:
              "linear-gradient(180deg, #e8a0b4 0%, #d98fa5 40%, #cf8498 100%)",
            boxShadow:
              "0 8px 30px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.3)",
          }}
        >
          {/* Brand */}
          <div className="flex justify-center mb-2 sm:mb-3">
            <div className="px-3 sm:px-4 py-0.5 sm:py-1 bg-foreground/10 rounded-sm">
              <span className="text-accent-foreground font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase">
                Charmi
              </span>
            </div>
          </div>

          {/* Keys */}
          <div className="flex flex-col items-center gap-0.5 sm:gap-1">
            {keyRows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="flex gap-0.5 sm:gap-1"
                style={{ marginLeft: rowIndex * 6 }}
              >
                {row.map((key) => (
                  <span
                    key={key}
                    className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rounded-full
                      text-[8px] sm:text-[10px] md:text-xs font-bold
                      flex items-center justify-center
                      transition-all duration-75 ease-out
                      ${
                        activeKey === key
                          ? "bg-foreground/30 text-accent-foreground translate-y-0.5 scale-[0.97] shadow-none"
                          : "bg-[#f0e8dc] text-foreground shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
                      }`}
                  >
                    {key}
                  </span>
                ))}
              </div>
            ))}

            {/* Spacebar */}
            <div className="mt-0.5 sm:mt-1">
              <div
                className={`w-28 sm:w-36 md:w-44 h-4 sm:h-5 rounded-full transition-all duration-75 ease-out
                  ${
                    activeKey === " "
                      ? "bg-foreground/30 translate-y-0.5 scale-[0.97] shadow-none"
                      : "bg-[#f0e8dc] shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
                  }`}
              />
            </div>
          </div>
        </div>

        {/* Swinging ribbon tail */}
        <motion.div
          className="absolute top-0 left-2 sm:left-4 md:left-0 w-4 sm:w-6 h-16 sm:h-20 origin-bottom"
          animate={tailControls}
        >
          <div
            className="w-full h-full bg-linear-to-b from-accent/60 to-accent/20 rounded-b-full"
            style={{
              clipPath:
                "polygon(50% 0%, 65% 8%, 100% 100%, 0% 100%, 35% 8%)",
            }}
          />
        </motion.div>
      </div>
    </div>
  )
}
