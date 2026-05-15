"use client"

import * as React from "react"
import Link from "next/link"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Mail } from "lucide-react"

const mainLinks = [
  { label: "Home", href: "/#home" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
]

const otherLinks = [
  { label: "Hobby", href: "/hobby" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Services", href: "/services" },
]

const connectLinks = [
  { label: "GitHub", href: "https://github.com/salman-alfarisi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/salman-alfarisi/" },
  { label: "Email", href: "mailto:salmanalfarisi.dev@gmail.com" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-8">
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 sm:gap-10 md:gap-16">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h3 className="font-heading font-bold text-lg text-foreground">
              Salman<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Frontend Developer & UI/UX Designer crafting premium digital experiences.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com/salman-alfarisi" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/salman-alfarisi/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="mailto:salmanalfarisi.dev@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Main Menu */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-sm text-foreground uppercase tracking-wider">Main</h4>
            <ul className="space-y-3">
              {mainLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Menu */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-sm text-foreground uppercase tracking-wider">Other</h4>
            <ul className="space-y-3">
              {otherLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          {/* <div className="col-span-2 lg:col-span-1 space-y-4">
            <h4 className="font-heading font-semibold text-sm text-foreground uppercase tracking-wider">Connect</h4>
            <div className="flex items-center gap-4">
              <a href="https://github.com/salman-alfarisi" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/salman-alfarisi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="mailto:salmanalfarisi.dev@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div> */}

        </div>

        {/* Bottom bar */}
        <div className="max-w-6xl mx-auto mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-muted-foreground text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Salman Alfarisi. All rights reserved.
          </p>
          <p className="text-muted-foreground/60 text-xs text-center sm:text-right">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
