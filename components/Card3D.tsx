'use client'

import { motion } from 'framer-motion'

interface Card3DProps {
  children: React.ReactNode
  className?: string
  glareEnabled?: boolean
  intensity?: number
}

export default function Card3D({
  children,
  className = '',
}: Card3DProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  )
}
