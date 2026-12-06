import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { milestones, statement } from '../data/profile'
import { Reveal, SectionHeading } from './ui'

/** Kalimat besar yang menyala kata demi kata saat digulir. */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = statement.split(' ')
  return (
    <section className="py-28">
      <div ref={ref} className="container-x">
        <p className="eyebrow mb-8">Filosofi</p>
        <p className="max-w-5xl font-display text-3xl leading-[1.25] font-medium sm:text-5xl" aria-label={statement}>
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} gold={/Bertumbuh|berdampak/.test(w)}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </section>
  )
}

function Word({ children, progress, range, gold }: { children: string; progress: MotionValue<number>; range: [number, number]; gold: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span aria-hidden style={{ opacity }} className={`mr-[0.25em] inline-block ${gold ? 'text-gold-grad italic' : ''}`}>
      {children}
    </motion.span>
  )
}

/** Garis waktu karier dengan garis emas yang terisi mengikuti gulir. */
export default function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })

  return (
    <section id="perjalanan" className="py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Perjalanan Karier"
          title="Dari taman baca di Bone ke jajaran direksi."
          text="Tonggak-tonggak utama sejak 2016, disusun dari tanggal mulai setiap peran."
        />
        <ol ref={ref} className="relative">
          <div aria-hidden className="absolute top-0 bottom-0 left-[19px] w-px bg-line md:left-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute top-0 bottom-0 left-[19px] w-px origin-top bg-gradient-to-b from-gold-soft via-gold to-gold-deep shadow-[0_0_12px_#d4ae64] md:left-1/2"
          />
          {milestones.map((m, i) => {
            const right = i % 2 === 1
            return (
              <li key={m.year} className="relative pb-14 pl-14 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span
                  aria-hidden
                  className="absolute top-1 left-[19px] grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-gold/60 bg-night text-gold md:left-1/2"
                >
                  <span className="h-2.5 w-2.5 rotate-45 bg-gold" />
                </span>
                <Reveal className={right ? 'md:col-start-2' : 'md:text-right'}>
                  <p className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1px_#d4ae64] sm:text-6xl">{m.year}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{m.title}</h3>
                  <ul className={`mt-3 space-y-1.5 text-sm leading-relaxed text-muted ${right ? '' : 'md:ml-auto'} max-w-md`}>
                    {m.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
