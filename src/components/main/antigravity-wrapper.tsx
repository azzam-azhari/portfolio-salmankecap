"use client"

import React from "react"

interface AntigravityWrapperProps {
  children: React.ReactNode
  className?: string
  intensity?: number
  floating?: boolean
  delay?: number
}

export function AntigravityWrapper({ 
  children, 
  className, 
}: AntigravityWrapperProps) {
  return <div className={className}>{children}</div>
}
