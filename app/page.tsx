"use client"

import { motion } from "framer-motion"
import { TypewriterMachine } from "@/components/typewriter-machine"
import { NavBar } from "@/components/nav-bar"
import { Float } from "@/components/motion"

const introLines = [
  "Hi, I'm Charmi Solanki!",
  "",
  "Full-Stack web Developer & Designer",
  "crafting digital experiences",
  "with React, Next.js & Node.js.",
  "",
  "I build responsive, user-friendly",
  "websites with a passion for",
  "clean code & beautiful design.",
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      <NavBar currentPage="home" />

      

      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-12 pt-4">
        {/* Title */}
        <motion.div
          className="mb-4 md:mb-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h1 className="text-2xl md:text-4xl font-sans text-foreground tracking-wide">
            {"Charmi's Portfolio"}
          </h1>
          <motion.div
            className="flex items-center justify-center gap-3 mt-2"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="w-12 h-0.5 bg-primary" />
            <Float distance={3} duration={2.5}>
              <span className="text-muted-foreground text-xs tracking-[0.3em] uppercase font-sans">
                Ist. 2026
              </span>
            </Float>
            <div className="w-12 h-0.5 bg-primary" />
          </motion.div>
        </motion.div>

        {/* Typewriter with paper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <TypewriterMachine lines={introLines} />
        </motion.div>
      </main>

      {/* Paper texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50">
        <div className="w-full h-full paper-texture" />
      </div>
    </div>
  )
}



