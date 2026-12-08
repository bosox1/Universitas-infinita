import { motion } from 'motion/react'

export function Reveal({ children, delay = 0, className = '', y = 30 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <p className={`font-display text-xs tracking-[0.35em] uppercase ${light ? 'text-gold-light/80' : 'text-gold-dark'}`}>
      {children}
    </p>
  )
}

export function Ornament({ className = '' }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span className="text-xl leading-none">❦</span>
    </div>
  )
}
