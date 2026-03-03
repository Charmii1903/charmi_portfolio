
"use client"

import { useState } from "react"
import Image from "next/image"
import { PageWrapper } from "@/components/page-wrapper"
import { TypewriterText } from "@/components/typewriter-text"
import { Mail, Github, Linkedin, Send } from "lucide-react"
import { images } from "@/lib/cloudinary"

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [isSent, setIsSent] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "6522dde5-c0bb-45e6-a619-e0733836b899",
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      })

      const data = await res.json()

      if (data.success) {
        setIsSent(true)
        setFormState({ name: "", email: "", message: "" })

        setTimeout(() => setIsSent(false), 3000)
      }
    } catch (error) {
      console.error("Web3Forms error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PageWrapper title="Contact Me">
      {/* Intro */}
      <div className="text-center mb-10">
        <div
          className="inline-block p-6 rounded-lg bg-paper paper-texture border border-secondary"
          style={{ boxShadow: "3px 3px 0 var(--kraft)" }}
        >
          <TypewriterText
            text="Got a project in mind? Want to collaborate? Or just want to say hello? Drop me a line!"
            delay={25}
            className="text-foreground text-sm md:text-base font-sans"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact form */}
        <div
          className="relative p-6 md:p-8 rounded-lg bg-paper paper-texture border-2 border-secondary"
          style={{ boxShadow: "4px 4px 0 var(--kraft), 8px 8px 0 var(--border)" }}
        >
          {/* Stamp */}
          <div
            className="absolute -top-3 -right-3 w-16 h-16 border-2 border-dashed border-primary bg-background rotate-6 flex items-center justify-center"
            style={{ boxShadow: "2px 2px 0 var(--kraft)" }}
          >
            <Image
              src={images.stamp}
              alt="Postage Stamp"
              width={80}
              height={74}
              className="object-contain rotate-6deg opacity-90 sepia-[0.25]"
            />
          </div>

          <h2 className="font-sans text-lg text-foreground mb-1">
            Write to me
          </h2>
          <div className="w-20 h-0.5 bg-primary mb-6" />

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name */}
            <div>
              <label className="text-xs text-muted-foreground uppercase mb-1 block">
                Your Name
              </label>
              <input
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                onFocus={() => setIsTyping(true)}
                onBlur={() => setIsTyping(false)}
                className="w-full bg-transparent border-b-2 border-secondary focus:border-accent outline-none py-2 text-sm"
                placeholder="Dear Charmi, I'm..."
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs text-muted-foreground uppercase mb-1 block">
                Your Email
              </label>
              <input
                type="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                onFocus={() => setIsTyping(true)}
                onBlur={() => setIsTyping(false)}
                className="w-full bg-transparent border-b-2 border-secondary focus:border-accent outline-none py-2 text-sm"
                placeholder="your@email.com"
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-xs text-muted-foreground uppercase mb-1 block">
                Your Message
              </label>
              <textarea
                rows={4}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                onFocus={() => setIsTyping(true)}
                onBlur={() => setIsTyping(false)}
                className="w-full bg-transparent border-b-2 border-secondary focus:border-accent outline-none py-2 text-sm resize-none"
                placeholder="I'd love to chat about..."
                required
              />
            </div>

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-center gap-1 text-accent text-xs">
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-float" />
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-float delay-200" />
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-float delay-400" />
                <span className="ml-1">typing...</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || isSent}
              className={`mt-2 flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm border-2 transition-all
                ${
                  isSent
                    ? "bg-accent text-accent-foreground border-accent"
                    : "bg-primary text-primary-foreground border-primary hover:bg-accent hover:scale-105"
                }`}
              style={{
                boxShadow: !isSent ? "2px 2px 0 var(--kraft)" : undefined,
              }}
            >
              {isSent ? (
                "Letter Sent!"
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {isLoading ? "Sending..." : "Send Letter"}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Contact links */}
        <div className="flex flex-col gap-5">
          <ContactCard
            icon={<Mail />}
            label="Email"
            value="charmisolanki1907@gmail.com"
            href="mailto:charmisolanki1907@gmail.com"
          />
          <ContactCard
            icon={<Github />}
            label="GitHub"
            value="github.com/charmii1903"
            href="https://github.com/charmii1903"
          />
          <ContactCard
            icon={<Linkedin />}
            label="LinkedIn"
            value="Charmi Solanki"
            href="https://www.linkedin.com/in/charmi-solanki-71aa362b8/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          />
        </div>
      </div>
    </PageWrapper>
  )
}

/* Contact Card */
function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 p-5 rounded-lg bg-paper border-2 border-secondary paper-texture hover:border-accent hover:scale-[1.02] transition-all"
      style={{ boxShadow: "2px 2px 0 var(--kraft)" }}
    >
      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-accent transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-xs text-muted-foreground uppercase">{label}</p>
        <p className="text-sm">{value}</p>
      </div>
    </a>
  )
}