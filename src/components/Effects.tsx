import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { showIntro } from './ui'

/** Layar pembuka singkat: monogram RI tergambar lalu terangkat. Hanya sekali per sesi. */
export function Intro() {
  const [show, setShow] = useState(showIntro)
  useEffect(() => {
    if (!show) return
    sessionStorage.setItem('intro-seen', '1')
    const t = setTimeout(() => setShow(false), 1300)
    return () => clearTimeout(t)
  }, [show])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-label="Memuat halaman"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] grid place-items-center bg-night"
        >
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 100 100" className="h-24 w-24">
              <motion.circle
                cx="50" cy="50" r="46" fill="none" stroke="#d4ae64" strokeWidth="1.5"
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: 'easeInOut' }}
                style={{ transformOrigin: 'center' }}
              />
              <motion.text
                x="50" y="60" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="30" fontWeight="700" fill="#d4ae64"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                RI
              </motion.text>
            </svg>
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, letterSpacing: '0.4em' }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-5 text-xs text-muted uppercase"
            >
              Growth & Make Impact
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Cahaya emas lembut yang mengikuti kursor (hanya perangkat dengan mouse) + sorotan di kartu. */
export function CursorGlow() {
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const sx = useSpring(x, { stiffness: 140, damping: 22 })
  const sy = useSpring(y, { stiffness: 140, damping: 22 })
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    setFine(mq.matches)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const card = (e.target as Element | null)?.closest?.('.card') as HTMLElement | null
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!fine) return null
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-0 -ml-[300px] -mt-[300px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgb(212_174_100/0.08),transparent_60%)]"
    />
  )
}

/** Membungkus elemen agar sedikit miring 3D mengikuti kursor, dengan kilau yang bergeser. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-7, 7]), { stiffness: 150, damping: 18 })
  const shine = useTransform([px, py], ([a, b]) => `radial-gradient(circle at ${(a as number) * 100}% ${(b as number) * 100}%, rgb(255 255 255 / 0.18), transparent 50%)`)

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current!.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width)
        py.set((e.clientY - r.top) / r.height)
      }}
      onPointerLeave={() => {
        px.set(0.5)
        py.set(0.5)
      }}
    >
      {children}
      <motion.div aria-hidden style={{ background: shine }} className="pointer-events-none absolute inset-0 rounded-[2rem] mix-blend-overlay" />
    </motion.div>
  )
}

/** Teks yang muncul kata per kata dari balik "tirai". */
export function MaskWords({ words, delay = 0, className }: { words: { text: string; className?: string }[]; delay?: number; className?: string }) {
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${w.className ?? ''}`}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {w.text}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
