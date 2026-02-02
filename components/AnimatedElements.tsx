'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'

// Animated counter
interface CounterProps {
  from?: number
  to: number
  duration?: number
  className?: string
  suffix?: string
  prefix?: string
}

export function Counter({
  from = 0,
  to,
  duration = 2,
  className = '',
  suffix = '',
  prefix = '',
}: CounterProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [hasAnimated, setHasAnimated] = useState(false)

  const springValue = useSpring(from, {
    stiffness: 50,
    damping: 30,
    duration: duration * 1000,
  })

  const display = useTransform(springValue, (value) => Math.round(value))
  const [displayValue, setDisplayValue] = useState(from)

  useEffect(() => {
    if (isInView && !hasAnimated) {
      springValue.set(to)
      setHasAnimated(true)
    }
  }, [isInView, hasAnimated, springValue, to])

  useEffect(() => {
    const unsubscribe = display.on('change', (value) => {
      setDisplayValue(value)
    })
    return unsubscribe
  }, [display])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}

// Animated gradient border
export function GradientBorder({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`relative p-[1px] rounded-2xl overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, #4F46E5, #06B6D4, #10B981, #4F46E5)',
          backgroundSize: '300% 100%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <div className="relative bg-[#0A0A0A] rounded-2xl">{children}</div>
    </div>
  )
}

// Morphing shape
export function MorphingShape({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{
        borderRadius: [
          '60% 40% 30% 70%/60% 30% 70% 40%',
          '30% 60% 70% 40%/50% 60% 30% 60%',
          '60% 40% 30% 70%/60% 30% 70% 40%',
        ],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

// Pulsing dot
export function PulsingDot({
  className = '',
  color = 'bg-green-500',
}: {
  className?: string
  color?: string
}) {
  return (
    <span className={`relative flex h-3 w-3 ${className}`}>
      <span
        className={`animate-ping absolute inline-flex h-full w-full rounded-full ${color} opacity-75`}
      />
      <span className={`relative inline-flex rounded-full h-3 w-3 ${color}`} />
    </span>
  )
}

// Animated underline link
export function AnimatedLink({
  children,
  href = '#',
  className = '',
}: {
  children: React.ReactNode
  href?: string
  className?: string
}) {
  return (
    <motion.a
      href={href}
      className={`relative inline-block ${className}`}
      whileHover="hover"
    >
      {children}
      <motion.span
        className="absolute bottom-0 left-0 h-[1px] bg-current"
        initial={{ width: 0 }}
        variants={{
          hover: { width: '100%' },
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      />
    </motion.a>
  )
}

// Reveal mask (wipe animation)
export function RevealMask({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ x: '-100%' }}
        animate={isInView ? { x: '100%' } : {}}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.645, 0.045, 0.355, 1],
        }}
        className="absolute inset-0 bg-white z-10"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.01, delay: delay + 0.4 }}
      >
        {children}
      </motion.div>
    </div>
  )
}

// Infinite marquee - CSS animation for better performance
export function Marquee({
  children,
  className = '',
}: {
  children: React.ReactNode
  speed?: number
  className?: string
}) {
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="inline-flex animate-marquee">
        {children}
        {children}
      </div>
    </div>
  )
}
