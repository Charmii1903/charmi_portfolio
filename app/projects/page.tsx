
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PageWrapper } from "@/components/page-wrapper"
import { Reveal, HoverCard, staggerContainer, staggerItem } from "@/components/motion"
import { ExternalLink, Code2, Palette, ChevronRight, X } from "lucide-react"
import { images, videos } from "@/lib/cloudinary"

/* ================= TYPES ================= */

type Project = {
  title: string
  description: string
  tags: string[]
  video?: string
  link?: string
  figmaLink?: string
}

/* ================= DATA ================= */

const webProjects: Project[] = [
  {
    title: "GLOBETROTTER",
    description:
      "A smart travel management system that simplifies and personalizes trip planning with intelligent recommendations and automated itineraries.",
    tags: ["React.js", "Node.js", "MongoDB"],
    video: videos.globetrotter,
  },
  {
    title: "DOCUSYNC",
    description:
      "A document management system built during internship, featuring real-time collaboration and file organization.",
    tags: ["Next.js", "Node.js", "Strapi"],
    video: videos.docusync,
  },
  {
    title: "SAKHI",
    description:
      "An e-commerce platform specializing in ladies apparel with beautiful product showcases and smooth shopping experience.",
    tags: ["React.js", "Tailwind CSS", "Node.js"],
    link: "https://sakhi-frontend.vercel.app",
  },
  {
    title: "VISUCEPT",
    description:
      "A text to image generator website that transforms written descriptions into visual content using AI.",
    tags: ["JavaScript", "AI/ML", "CSS"],
    video: videos.visucept,
  },
  {
    title: "RETROSNAP",
    description:
      "A digital photobooth application with retro filters and vintage-style photo output.",
    tags: ["React.js", "Canvas API", "CSS"],
    link: "https://retro-snap-photobooth.vercel.app",
  },
]

const designProjects: Project[] = [
  {
    title: "Photobooth",
    description:
      "A cute and Pinterest-inspired photobooth design with playful UI elements and warm aesthetics.",
    tags: ["Figma", "UI/UX"],
    figmaLink: "https://www.figma.com/design/58jRBknejv5qjRIHxDloq6/photobooth?node-id=0-1&p=f&t=rvfDIzGPtlz4Rjls-0",
  },
]
const pythonProjects: Project[] = [
  {
    title: "Gesture controlled smart mouse",
    description:
      "A touchless smart mouse powered by hand gestures.",
    tags: ["Python"],
    video: videos.s_mouse,
  }
]
/* ================= PAGE ================= */

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<"web" | "design" | "python">("web")
  const [activeVideo, setActiveVideo] = useState<string | null>(null)

  const projects =
  activeTab === "web"
    ? webProjects
    : activeTab === "design"
    ? designProjects
    : pythonProjects

  return (
    <PageWrapper title="My Projects">

      {/* ================= TABS ================= */}
      <Reveal>
        <div className="flex justify-center gap-2 mb-8">
          {(["web", "design", "python"] as const).map((tab) => {
            const Icon =
  tab === "web" ? Code2 : tab === "design" ? Palette : Code2
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 font-sans text-sm
                  ${isActive
                    ? "bg-accent text-accent-foreground border-accent"
                    : "bg-paper border-secondary"}
                `}
              >
                <Icon className="w-4 h-4" />
                {tab === "web"
  ? "Web Development"
  : tab === "design"
  ? "UI/UX Design"
  : "Python / ML"}
              </button>
            )
          })}
        </div>
      </Reveal>

      {/* ================= PROJECTS ================= */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0 }}
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={staggerItem}>
              <HoverCard>
                <div
                  className="relative p-6 rounded-lg bg-paper border-2 border-secondary paper-texture h-full"
                  style={{ boxShadow: "3px 3px 0 var(--kraft)" }}
                >
                  <h3 className="text-lg font-sans flex items-center gap-2 mb-2">
                    {project.title}
                    <ChevronRight className="w-4 h-4 text-accent" />
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-[11px] bg-muted border border-secondary rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* ================= VIEW BUTTON ================= */}
                  <div className="absolute bottom-4 right-4">
                    {project.video && (
                      <button
                        onClick={() => setActiveVideo(project.video!)}
                        className="flex items-center gap-1 text-xs font-sans text-accent"
                      >
                        <ExternalLink className="w-3 h-3" />
                        View
                      </button>
                    )}

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-sans text-accent"
                      >
                        <ExternalLink className="w-3 h-3" />
                        View
                      </a>
                    )}

                    {project.figmaLink && (
                      <a
                        href={project.figmaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-sans text-accent"
                      >
                        <ExternalLink className="w-3 h-3" />
                        View Figma
                      </a>
                    )}
                  </div>
                </div>
              </HoverCard>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* ================= VIDEO MODAL ================= */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              className="relative bg-paper border-2 border-secondary rounded-xl p-4 max-w-4xl w-full paper-texture"
              style={{ boxShadow: "6px 6px 0 var(--kraft)" }}
              initial={{ scale: 0.9, rotate: -1 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Scrapbook corners */}
              <span className="absolute -top-2 -left-2 w-4 h-4 bg-muted border border-secondary rotate-12" />
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-muted border border-secondary -rotate-12" />
              <span className="absolute -bottom-2 -left-2 w-4 h-4 bg-muted border border-secondary -rotate-6" />
              <span className="absolute -bottom-2 -right-2 w-4 h-4 bg-muted border border-secondary rotate-6" />

              {/* Header */}
              <div className="flex justify-between items-center mb-3">
                <p className="font-sans text-sm tracking-wide">
                  Project Preview
                </p>

                <button
                  onClick={() => setActiveVideo(null)}
                  className="p-1.5 rounded-full bg-muted border border-secondary hover:bg-accent hover:text-accent-foreground transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Video */}
              <div className="rounded-lg overflow-hidden border-2 border-secondary bg-black">
                <video
                  src={activeVideo}
                  controls
                  autoPlay
                  muted
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </PageWrapper>
  )
}