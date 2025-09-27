'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { forwardRef, ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ children, href, onClick, variant = 'primary', size = 'md', className = '', disabled = false, type = 'button', ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accentPrimary disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variantClasses = {
      primary: 'bg-transparent text-textDefault border-2 border-accentPrimary hover:bg-accent-gradient hover:text-background hover:border-transparent',
      secondary: 'bg-accentPrimary text-background hover:bg-accentSecondary'
    }
    
    const sizeClasses = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg'
    }
    
    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

    if (href) {
      return (
        <Link href={href} passHref>
          <motion.a
            className={classes}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            ref={ref as any}
            {...props}
          >
            {children}
          </motion.a>
        </Link>
      )
    }

    return (
      <motion.button
        className={classes}
        onClick={onClick}
        disabled={disabled}
        type={type}
        whileHover={{ scale: disabled ? 1 : 1.05 }}
        whileTap={{ scale: disabled ? 1 : 0.95 }}
        ref={ref as any}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export default Button