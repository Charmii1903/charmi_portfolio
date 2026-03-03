"use client"

import { type ReactNode } from "react"
import { motion } from "framer-motion"
import { NavBar } from "./nav-bar"
import { Reveal, Float } from "./motion"

interface PageWrapperProps {
  children: ReactNode
  title: string
}

export function PageWrapper({ children, title }: PageWrapperProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      <NavBar />

      <motion.main
        className="flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {/* Page title banner */}
        <div className="border-b border-secondary bg-paper/50 overflow-hidden relative">
          <div className="max-w-4xl mx-auto px-4 py-5 md:py-6 text-center">
            <motion.h1
              className="font-sans text-xl md:text-2xl text-foreground"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {title}
            </motion.h1>
            <motion.div
              className="flex items-center justify-center gap-3 mt-2"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="w-8 h-0.5 bg-primary" />
              <Float distance={3} duration={2}>
                <div className="w-2 h-2 rounded-full bg-accent" />
              </Float>
              <div className="w-8 h-0.5 bg-primary" />
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
          {children}
        </div>
      </motion.main>

      {/* Footer */}
      <Reveal delay={0.2}>
        <footer className="border-t border-secondary py-6 text-center bg-paper/30">
          <p className="text-muted-foreground text-xs font-sans tracking-wide">
            {" © 2026 - Charmi"}
          </p>
        </footer>
      </Reveal>

      {/* Paper texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50">
        <div className="w-full h-full paper-texture" />
      </div>
    </div>
  )
}
