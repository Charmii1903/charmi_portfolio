


"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { PageWrapper } from "@/components/page-wrapper"
import { TypewriterText } from "@/components/typewriter-text"
import {
  Reveal,
  HoverCard,
  ScaleIn,
  staggerContainer,
  staggerItem,
} from "@/components/motion"
import { GraduationCap, Briefcase, Code2, Palette } from "lucide-react"
import { images } from "@/lib/cloudinary"

const skills = [
  { category: "Frontend", items: ["React.js", "Next.js", "HTML", "CSS", "JavaScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "MongoDB", "Strapi"] },
  { category: "Design", items: ["Figma", "UI/UX"] },
  { category: "Languages", items: ["JavaScript", "Python", "C++"] },
]

const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    school: "VSITR, Gandhinagar, Gujarat",
    year: "2021 - 2025",
    grade: "CPI - 8.44",
  },
  {
    degree: "HSC",
    school: "M.B.Patel Eng. Med. Sec. School, Gandhinagar",
    year: "2019 - 2021",
    grade: "79%",
  },
  {
    degree: "SSC",
    school: "S.G. Eng. Med. School, Gandhinagar",
    year: "2018 - 2019",
    grade: "84%",
  },
]

export default function AboutPage() {
  return (
    <PageWrapper title="About Me">

      {/* Intro Section */}
      <Reveal>
        <section
          className="mb-10 p-6 md:p-8 rounded-lg bg-paper paper-texture border border-secondary relative"
          style={{ boxShadow: "3px 3px 0 var(--kraft), 6px 6px 0 var(--border)" }}
        >
          <div className="absolute -top-3 left-6 px-3 py-1 bg-primary rounded-sm">
            <span className="text-primary-foreground text-xs font-sans tracking-wider">
              ABOUT
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

            {/* Text */}
            <div className="md:col-span-2">
              <TypewriterText
                text={`Hi, I’m Charmi Solanki, a Full Stack Web Developer based in Gujarat, India.
I’m a Computer Science Engineering graduate with a strong interest in building modern, user-focused web applications. I specialize in full-stack development using React, Next.js, Node.js, MongoDB, and PostgreSQL, with a focus on responsive UI and clean architecture.

During my internship at The Special Character, I worked on Docusync, a document management system, gaining hands-on experience with API integration, secure data handling, and Agile team collaboration.

I’ve built production-ready projects like Sakhi, a women’s clothing e-commerce platform, along with Retrosnap, Visucept, and Globetrotter, focusing on usability, performance, and modern UI/UX. I enjoy learning new technologies and building reliable, visually appealing digital products.`}
                delay={20}
                className="text-foreground leading-relaxed text-sm md:text-base font-sans"
              />
            </div>

            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex justify-center md:justify-end"
            >
              <div
                className="relative w-40 h-48 md:w-48 md:h-56 rounded-lg overflow-hidden border border-secondary bg-paper paper-texture"
                style={{ boxShadow: "3px 3px 0 var(--kraft)" }}
              >
                <Image
                  src={images.profile}
                  alt="Charmi Solanki"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

          </div>
        </section>
      </Reveal>

      {/* Skills Section */}
      <Reveal delay={0.1}>
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-5 h-5 text-accent" />
            <h2 className="text-xl md:text-2xl font-sans">Skills</h2>
            <motion.div
              className="flex-1 h-px bg-secondary"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skills.map((group) => (
              <motion.div key={group.category} variants={staggerItem}>
                <HoverCard>
                  <div
                    className="p-4 md:p-5 rounded-lg bg-paper border border-secondary paper-texture"
                    style={{ boxShadow: "2px 2px 0 var(--kraft)" }}
                  >
                    <h3 className="text-accent text-sm font-sans uppercase tracking-wider mb-3">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill, i) => (
                        <ScaleIn key={skill} delay={i * 0.04}>
                          <span className="px-3 py-1 text-xs bg-muted rounded-full border border-secondary hover:bg-primary hover:text-primary-foreground transition">
                            {skill}
                          </span>
                        </ScaleIn>
                      ))}
                    </div>
                  </div>
                </HoverCard>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </Reveal>

      {/* Education Section */}
      <Reveal delay={0.1}>
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-5 h-5 text-accent" />
            <h2 className="text-xl md:text-2xl font-sans">Education</h2>
            <motion.div className="flex-1 h-px bg-secondary" />
          </div>

          <motion.div className="flex flex-col gap-4">
            {education.map((edu) => (
              <HoverCard key={edu.degree}>
                <div
                  className="p-5 rounded-lg bg-paper border border-secondary paper-texture"
                  style={{ boxShadow: "2px 2px 0 var(--kraft)" }}
                >
                  <div className="flex justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="font-sans">{edu.degree}</h3>
                      <p className="text-muted-foreground text-sm">{edu.school}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">{edu.year}</span>
                      <span className="px-2 py-0.5 bg-primary/20 text-accent rounded-full text-xs">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                </div>
              </HoverCard>
            ))}
          </motion.div>
        </section>
      </Reveal>

      {/* Experience Section */}
      <Reveal delay={0.1}>
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-5 h-5 text-accent" />
            <h2 className="text-xl md:text-2xl font-sans">Experience</h2>
            <motion.div className="flex-1 h-px bg-secondary" />
          </div>

          <HoverCard>
            <div
              className="p-6 rounded-lg bg-paper border border-secondary paper-texture"
              style={{ boxShadow: "2px 2px 0 var(--kraft)" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Palette className="w-4 h-4 text-accent" />
                <h3 className="font-sans">Web Developer Intern</h3>
              </div>
              <p className="text-accent text-sm mb-2">The Special Character</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Developed a document management system in a collaborative team environment.
                Worked on UI responsiveness, API integration, and secure data handling.
              </p>
            </div>
          </HoverCard>
        </section>
      </Reveal>

    </PageWrapper>
  )
}