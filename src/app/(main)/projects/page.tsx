"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AntigravityWrapper } from "@/components/main/antigravity-wrapper"
import { FadeUp } from "@/components/main/fade-up"
import { ExternalLink, ArrowLeft } from "lucide-react"
import Link from "next/link"

const allProjects = [
  {
    title: "E-Commerce Platform",
    description: "A modern e-commerce solution built with Next.js, Stripe, and Tailwind CSS. Features full cart functionality and user authentication.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Tailwind", "Stripe"],
    delay: 0.1,
  },
  {
    title: "Task Management App",
    description: "A beautiful and intuitive task manager with drag-and-drop support, dark mode, and real-time synchronization.",
    image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Firebase", "Framer Motion"],
    delay: 0.2,
  },
  {
    title: "AI Dashboard",
    description: "Analytics dashboard for AI models with real-time data visualization, customizable widgets, and comprehensive reporting.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Recharts", "Tailwind"],
    delay: 0.3,
  },
  {
    title: "Social Media Clone",
    description: "A full-stack social media application featuring real-time chat, post creation, likes, and nested comments.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    delay: 0.4,
  },
  {
    title: "Finance Tracker",
    description: "Personal finance tracking app with budgeting tools, expense categorization, and beautiful charts.",
    image: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Redux", "Chart.js"],
    delay: 0.5,
  },
  {
    title: "Travel Booking Site",
    description: "A modern travel booking platform with search filters, interactive maps, and a seamless checkout experience.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Tailwind", "Mapbox"],
    delay: 0.6,
  },
  {
    title: "Furnitur Apps Augmented Reality",
    description: "Aplikasi Augmented Reality berbasis Android untuk simulasi penempatan furnitur sebagai strategi pemasaran menggunakan metode markerless.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop",
    tags: ["C#"],
    delay: 0.7,
  },
  {
    title: "Dashboard SDIT Fajar",
    description: "Sistem manajemen sekolah dasar yang mencakup pengelolaan data siswa, guru, dan pelacakan pembayaran.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Shadcn", "Firebase"],
    delay: 0.8,
  },
  {
    title: "Wedding Invitation",
    description: "Website undangan pernikahan digital yang responsif dengan desain elegan.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop",
    tags: ["HTML", "CSS"],
    delay: 0.9,
  },
  {
    title: "Kedai Kopi",
    description: "Website profil dan katalog menu interaktif untuk bisnis kedai kopi.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop",
    tags: ["HTML", "CSS"],
    delay: 1,
  },
  {
    title: "Landing Page Portfolio",
    description: "Website portofolio personal untuk menampilkan proyek pengembangan web dan desain antarmuka.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Shadcn"],
    delay: 1.1,
  }
]

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/30 pt-32 pb-24">
      {/* Background ambient light */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <main className="container mx-auto px-4 md:px-6">
        <FadeUp>
          <div className="mb-12 max-w-6xl mx-auto">
            <Link href="/#projects">
              <Button variant="ghost" className="mb-6 rounded-full hover:bg-primary/10 hover:text-primary transition-colors gap-2 -ml-4">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-foreground mb-6">
              All <span className="text-primary">Projects</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl">
              A complete showcase of my recent work, side projects, and experiments in web development and design.
            </p>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {allProjects.map((project, idx) => (
            <FadeUp key={idx} delay={project.delay}>
              <AntigravityWrapper intensity={1} delay={project.delay}>
                <div className="group relative bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-video relative overflow-hidden bg-secondary">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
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
                    <p className="text-muted-foreground text-sm flex-grow mb-6">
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
            </FadeUp>
          ))}
        </div>
      </main>
    </div>
  )
}
