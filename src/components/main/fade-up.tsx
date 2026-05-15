"use client"

import * as React from "react"
import { motion, HTMLMotionProps, Variants } from "framer-motion"

interface MotionProps extends HTMLMotionProps<"div"> {
  delay?: number
  duration?: number
  once?: boolean
  amount?: number
}

const defaultSpring = {
  type: "spring",
  stiffness: 100,
  damping: 20,
} as const

export function FadeUp({ 
  children, 
  className, 
  delay = 0, 
  once = true, 
  amount = 0.2,
  ...props 
}: MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        ...defaultSpring,
        delay,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function StaggerContainer({ 
  children, 
  className, 
  delayChildren = 0, 
  staggerChildren = 0.15,
  once = true,
  amount = 0.2,
  ...props 
}: MotionProps & { delayChildren?: number; staggerChildren?: number }) {
  const variants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, ...props }: HTMLMotionProps<"div">) {
  const variants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: defaultSpring
    },
  }

  return (
    <motion.div
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
