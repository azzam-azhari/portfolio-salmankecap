"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StaggerContainer, StaggerItem } from "@/components/main/fade-up"
import { ArrowLeft, Construction } from "lucide-react"

interface ComingSoonPageProps {
  title: string
  description: string
}

export default function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center pt-24 pb-16 relative">
      <div className="container mx-auto px-4 md:px-6">
        <StaggerContainer className="max-w-2xl mx-auto text-center space-y-8">
          <StaggerItem>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4">
              <Construction className="w-8 h-8" />
            </div>
          </StaggerItem>

          <StaggerItem>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground leading-[1.1]">
              {title} <span className="text-primary">Ongoing</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-sans">
              {description}
            </p>
          </StaggerItem>

          <StaggerItem className="pt-4">
            <Link href="/">
              <Button variant="outline" className="rounded-full px-8 h-12 gap-2 text-base transition-all hover:scale-105 hover:bg-primary/10 border-primary/20 hover:border-primary/50">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  )
}
