"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// Menggunakan React.ComponentProps agar kebal terhadap perubahan lokasi tipe dari next-themes
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}