'use client'

import { motion } from 'framer-motion'
import { ReactNode, forwardRef } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, className = '', hover = true }, ref) => {
    const baseClasses = 'bg-cardBg border border-cardBorder rounded-2xl p-6 transition-all duration-300'
    const hoverClasses = hover ? 'card-glow hover:border-accentPrimary hover:scale-105' : ''
    const classes = `${baseClasses} ${hoverClasses} ${className}`

    return (
      <motion.div
        ref={ref}
        className={classes}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    )
  }
)

Card.displayName = 'Card'

export default Card