"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AntigravityWrapper } from "@/components/main/antigravity-wrapper"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/main/fade-up"
import { ArrowRight, Download, Mail, ExternalLink } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  SiHtml5, SiCss, SiJavascript, SiTailwindcss,
  SiReact, SiNextdotjs, SiOpenai, SiGooglegemini,
} from "react-icons/si"

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A modern e-commerce solution built with Next.js, Stripe, and Tailwind CSS. Features full cart functionality and user authentication.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Tailwind", "Stripe"],
  },
  {
    title: "Task Management App",
    description: "A beautiful and intuitive task manager with drag-and-drop support, dark mode, and real-time synchronization.",
    image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Firebase", "Framer Motion"],
  },
  {
    title: "AI Dashboard",
    description: "Analytics dashboard for AI models with real-time data visualization, customizable widgets, and comprehensive reporting.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Recharts", "Tailwind"],
  },
]

const experiences = [
  {
    role: "IT Staff",
    company: "Baitul Maal Hidayatullah",
    period: "2025 - Present",
    description: "Managing and maintaining the IT infrastructure of the organization, including hardware, software, and network systems.",
  },
  {
    role: "Web Developer",
    company: "SDIT Fajar",
    period: "2023 - 2024",
    description: "Build website for school and for manage students data. Manage employees data and alumni data. Using Next.js, Tailwind CSS, and Firebase.",
  },
  {
    role: "Ui/Ux Designer",
    company: "Seven Inc.",
    period: "2022 - 2023",
    description: "Designing user interfaces for web applications and mobile applications. Using Figma. Improving user experience through wireframing, prototyping, and usability testing.",
  },
]

const skillGroups = [
  {
    label: "Frontend",
    skills: [
      { name: "HTML", Icon: SiHtml5, color: "text-orange-500" },
      { name: "CSS", Icon: SiCss, color: "text-blue-500" },
      { name: "JavaScript", Icon: SiJavascript, color: "text-yellow-400" },
    ],
  },
  {
    label: "Frameworks & Styling",
    skills: [
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "text-cyan-400" },
      { name: "React", Icon: SiReact, color: "text-sky-400" },
      { name: "Next.js", Icon: SiNextdotjs, color: "text-foreground" },
      { name: "Antigravity", Icon: SiReact, color: "text-primary" },
    ],
  },
  {
    label: "AI Tools",
    skills: [
      { name: "ChatGPT", Icon: SiOpenai, color: "text-green-400" },
      { name: "Gemini", Icon: SiGooglegemini, color: "text-blue-400" },
    ],
  },
]

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/30 font-sans">

      {/* Background ambient light */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <main className="container mx-auto px-4 md:px-6">

        {/* --- HERO SECTION --- */}
        <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 relative">
          <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Grid: Text Content */}
            <StaggerContainer className="flex flex-col items-start text-left z-10 space-y-4">
              <StaggerItem>
                <span className="text-foreground/40 text-xs md:text-sm font-medium tracking-wider uppercase">
                  Salman Alfarisi
                </span>
              </StaggerItem>

              <StaggerItem>
                <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-5xl tracking-tight text-foreground leading-[1.1]">
                  Crafting <span className="text-primary">Engaging Digital Experiences</span> with Precision.
                </h1>
              </StaggerItem>

              <StaggerItem>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg">
                  I'm Salman, a Frontend Developer and UI/UX Designer who actively builds personal projects and is always eager to learn new things.
                </p>
              </StaggerItem>

              <StaggerItem className="flex flex-wrap items-center gap-4 pt-4">
                <AntigravityWrapper intensity={0.5}>
                  <a href="#contact">
                    <Button size="lg" className="rounded-full px-8 h-14 gap-2 text-base shadow-lg shadow-primary/25 transition-all hover:scale-105 bg-primary hover:bg-primary/90 text-primary-foreground">
                      Contact me
                    </Button>
                  </a>
                </AntigravityWrapper>
                <AntigravityWrapper intensity={0.5}>
                  <a href="#projects">
                    <Button size="lg" variant="outline" className="rounded-full px-8 h-14 gap-2 text-base transition-all hover:scale-105 hover:bg-primary/10 border-primary/20 hover:border-primary/50">
                      View work <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </AntigravityWrapper>
              </StaggerItem>

              <StaggerItem className="flex items-center gap-4 pt-2">
                <a href="https://github.com/salman-alfarisi" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="rounded-full hover:text-primary hover:bg-primary/10 transition-colors text-muted-foreground">
                    <FaGithub className="w-5 h-5" />
                  </Button>
                </a>
                <a href="https://www.linkedin.com/in/salman-alfarisi/" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="rounded-full hover:text-primary hover:bg-primary/10 transition-colors text-muted-foreground">
                    <FaLinkedin className="w-5 h-5" />
                  </Button>
                </a>
                <a href="mailto:salmanalfarisi.dev@gmail.com">
                  <Button variant="ghost" size="icon" className="rounded-full hover:text-primary hover:bg-primary/10 transition-colors text-muted-foreground">
                    <Mail className="w-5 h-5" />
                  </Button>
                </a>
              </StaggerItem>
            </StaggerContainer>

            {/* Right Grid: Profile Image */}
            <div className="z-10 w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
              <FadeUp delay={0.4}>
                <AntigravityWrapper intensity={1.5}>
                  <div className="relative aspect-square w-full">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl transform -rotate-6"></div>
                    <div className="absolute inset-0 bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
                      <div className="w-full h-full bg-secondary/50 flex items-center justify-center">
                        <span className="text-muted-foreground font-heading">Profile Image</span>
                      </div>
                    </div>
                  </div>
                </AntigravityWrapper>
              </FadeUp>
            </div>

          </div>
        </section>

        {/* --- PROJECTS SECTION --- */}
        <section id="projects" className="py-24 md:py-32">
          <FadeUp>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-16 text-center">
              Featured <span className="text-primary">Projects</span>
            </h2>
          </FadeUp>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto" amount={0.1}>
            {projects.map((project, idx) => (
              <StaggerItem key={idx}>
                <AntigravityWrapper intensity={1}>
                  <div className="group relative bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full">
                    <div className="aspect-video relative overflow-hidden bg-secondary">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Button variant="secondary" size="icon" className="rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-primary border-none">
                          <ExternalLink className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="font-heading text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-muted-foreground text-sm flex-grow mb-6 font-sans">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map((tag, tIdx) => (
                          <Badge key={tIdx} variant="outline" className="bg-secondary/50 text-xs text-muted-foreground font-normal">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </AntigravityWrapper>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp className="mt-16 text-center">
            <AntigravityWrapper intensity={0.5}>
              <Link href="/projects">
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 gap-2 text-base transition-all hover:scale-105 hover:bg-primary/10 border-primary/20 hover:border-primary/50">
                  View All Projects <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </AntigravityWrapper>
          </FadeUp>
        </section>

        {/* --- EXPERIENCE SECTION --- */}
        <section id="experience" className="py-24 md:py-32">
          <FadeUp>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-16 text-center">
              Professional <span className="text-primary">Experience</span>
            </h2>
          </FadeUp>

          <StaggerContainer className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 items-start">
            {/* Left: Experience accordion */}
            <StaggerItem>
              <AntigravityWrapper intensity={0.5}>
                <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-lg">
                  <Accordion defaultValue={["experience-0"]}>
                    {experiences.map((exp, idx) => (
                      <AccordionItem key={idx} value={`experience-${idx}`}>
                        <AccordionTrigger className="font-heading text-lg hover:text-primary transition-colors aria-expanded:text-primary group/trigger">
                          <div className="flex flex-col md:flex-row md:items-center text-left gap-1 md:gap-4 w-full">
                            <span className="font-bold flex-1">{exp.role}</span>
                            <span className="text-sm font-sans text-muted-foreground font-normal md:w-32">{exp.period}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="pt-2 pb-4 flex flex-col space-y-2">
                            <span className="font-heading text-primary font-medium">{exp.company}</span>
                            <p className="text-muted-foreground leading-relaxed font-sans text-[15px]">
                              {exp.description}
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </AntigravityWrapper>
            </StaggerItem>

            {/* Right: Skills & Tools */}
            <StaggerItem>
              <AntigravityWrapper intensity={0.5}>
                <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-lg space-y-7 sticky top-28">
                  <h3 className="font-heading font-bold text-xl text-foreground">
                    Skills &amp; <span className="text-primary">Tools</span>
                  </h3>
                  {skillGroups.map((group) => (
                    <div key={group.label}>
                      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground/60 mb-3">
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="flex items-center gap-2 bg-secondary/50 hover:bg-primary/10 border border-border/50 hover:border-primary/30 rounded-2xl px-3 py-2 transition-all duration-200 cursor-default group/skill"
                          >
                            <skill.Icon className={`w-4 h-4 ${skill.color} group-hover/skill:scale-110 transition-transform`} />
                            <span className="text-sm font-medium text-foreground">{skill.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </AntigravityWrapper>
            </StaggerItem>
          </StaggerContainer>
        </section>

        {/* --- CONTACT SECTION --- */}
        <section id="contact" className="py-24 md:py-32 mb-20">
          <div className="max-w-4xl mx-auto">
            <StaggerContainer className="bg-card border border-border rounded-[3rem] p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

              <StaggerItem>
                <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-6 relative z-10">
                  Ready to start a <span className="text-primary">project?</span>
                </h2>
              </StaggerItem>

              <StaggerItem>
                <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto relative z-10 font-sans">
                  I&apos;m currently available for freelance work and full-time opportunities.
                  Let&apos;s build something amazing together.
                </p>
              </StaggerItem>

              <StaggerItem>
                <AntigravityWrapper intensity={0.5}>
                  <a href="mailto:salmanalfarisi.dev@gmail.com">
                    <Button size="lg" className="rounded-full px-10 h-14 gap-3 text-lg shadow-lg shadow-primary/25 transition-all hover:scale-105 relative z-10 bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Mail className="w-5 h-5" /> Say Hello
                    </Button>
                  </a>
                </AntigravityWrapper>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      </main>
    </div>
  )
}
