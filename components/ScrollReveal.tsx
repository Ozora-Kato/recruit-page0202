'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface FadeInProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
}: FadeInProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration,
        delay,
        ease: 'easeOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Keep these for backwards compatibility but make them simpler
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: string
  distance?: number
  once?: boolean
}) {
  return (
    <FadeIn className={className} delay={delay}>
      {children}
    </FadeIn>
  )
}

export function StaggerContainer({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  delay?: number
}) {
  return <div className={className}>{children}</div>
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <FadeIn className={className}>
      {children}
    </FadeIn>
  )
}

export function Parallax({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
  speed?: number
}) {
  return <div className={className}>{children}</div>
}
