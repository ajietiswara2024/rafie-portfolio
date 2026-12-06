import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-3">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-muted">{text}</p>}
    </Reveal>
  )
}

// Intro hanya tampil sekali per sesi dan tidak tampil bila pengguna memilih "kurangi gerakan".
export const showIntro =
  typeof window !== 'undefined' &&
  !sessionStorage.getItem('intro-seen') &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const introDelay = showIntro ? 1.15 : 0
