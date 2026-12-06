import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { useMemo, useState } from 'react'
import { categories, experience, profile, type Category } from '../data/profile'
import { Reveal, SectionHeading, ease } from './ui'

const catColor: Record<Category, string> = {
  pimpinan: '#d4ae64',
  bisnis: '#7fa3d9',
  operasional: '#9aa6bd',
  sosial: '#d0567a',
}

function initials(name: string) {
  return name
    .replace(/^(PT\.|CV\.)\s*/, '')
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w) && w !== '&')
    .slice(0, 3)
    .map((w) => w[0])
    .join('')
}

// Peta ekosistem: setiap perusahaan/lembaga di CV menjadi satu simpul yang terhubung ke pusat.
// Bisa diklik, disentuh, atau dipilih dengan keyboard — tidak bergantung pada hover.
export default function Ecosystem() {
  const nodes = useMemo(() => {
    const map = new Map<string, { company: string; category: Category; jobs: typeof experience }>()
    for (const j of experience) {
      const n = map.get(j.company)
      if (n) n.jobs.push(j)
      else map.set(j.company, { company: j.company, category: j.category, jobs: [j] })
    }
    const list = [...map.values()]
    return list.map((n, i) => {
      const a = (i / list.length) * Math.PI * 2 - Math.PI / 2
      const r = i % 2 ? 37 : 44
      return { ...n, x: 50 + Math.cos(a) * r, y: 50 + Math.sin(a) * r }
    })
  }, [])

  const [active, setActive] = useState(0)
  const [filter, setFilter] = useState<Category | 'semua'>('semua')
  const sel = nodes[active]

  return (
    <section id="ekosistem" className="py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Ekosistem Bisnis"
          title="Satu orang, delapan belas meja kerja."
          text="Setiap titik adalah perusahaan atau lembaga yang pernah dan sedang dipimpin, dikembangkan, atau diawasi. Pilih salah satu untuk melihat perannya."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => {
            const on = filter === c.id
            return (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                aria-pressed={on}
                className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition ${
                  on ? 'border-gold bg-gold/10 text-ink' : 'border-line text-muted hover:text-ink'
                }`}
              >
                {c.id !== 'semua' && <span className="h-2.5 w-2.5 rounded-full" style={{ background: catColor[c.id] }} />}
                {c.label}
              </button>
            )
          })}
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="relative mx-auto aspect-square w-full max-w-[560px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle cx="50" cy="50" r="44" fill="none" stroke="#22304d" strokeWidth="0.25" strokeDasharray="0.8 1.2" className="spin-slow" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
              <circle cx="50" cy="50" r="37" fill="none" stroke="#22304d" strokeWidth="0.25" />
              {nodes.map((n, i) => {
                const on = i === active
                return (
                  <line
                    key={n.company}
                    x1="50" y1="50" x2={n.x} y2={n.y}
                    stroke={on ? catColor[n.category] : '#d4ae64'}
                    strokeOpacity={on ? 0.9 : filter === 'semua' || filter === n.category ? 0.18 : 0.05}
                    strokeWidth={on ? 0.45 : 0.2}
                    className={on ? 'link-flow' : undefined}
                    style={on ? { strokeDasharray: '1.2 1.2' } : undefined}
                  />
                )
              })}
            </svg>

            <div className="absolute top-1/2 left-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2">
              <div className="pulse-dot aspect-square overflow-hidden rounded-full border-2 border-gold p-1">
                <img src={profile.photo} alt="" className="h-full w-full rounded-full object-cover object-[50%_45%]" loading="lazy" />
              </div>
            </div>

            {nodes.map((n, i) => {
              const on = i === active
              const dim = filter !== 'semua' && filter !== n.category
              return (
                <button
                  key={n.company}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-label={`${n.company}${n.jobs[0].role ? `, ${n.jobs[0].role}` : ''}`}
                  aria-pressed={on}
                  className="absolute grid h-11 w-11 place-items-center rounded-full border text-[10px] font-bold tracking-wide transition duration-300 sm:h-12 sm:w-12 sm:text-[11px]"
                  style={{
                    left: `${n.x}%`,
                    top: `${n.y}%`,
                    borderColor: catColor[n.category],
                    background: on ? catColor[n.category] : '#0c1629',
                    color: on ? '#070d1a' : catColor[n.category],
                    opacity: dim ? 0.25 : 1,
                    transform: `translate(-50%,-50%) scale(${on ? 1.18 : 1})`,
                    boxShadow: on ? `0 0 24px ${catColor[n.category]}` : 'none',
                  }}
                >
                  {initials(n.company)}
                </button>
              )
            })}
          </Reveal>

          <div aria-live="polite" className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={sel.company}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3, ease }}
                className="card p-7"
              >
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase" style={{ color: catColor[sel.category] }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: catColor[sel.category] }} />
                  {categories.find((c) => c.id === sel.category)?.label}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{sel.company}</h3>
                <div className="mt-5 space-y-5">
                  {sel.jobs.map((j) => (
                    <div key={j.period}>
                      {j.role && (
                        <p className="flex items-center gap-2 font-medium text-gold-soft">
                          <Briefcase size={16} /> {j.role}
                        </p>
                      )}
                      <p className="mt-1 text-sm text-gold">
                        {j.period} {j.current && <span className="ml-1 rounded-full bg-gold/15 px-2 py-0.5 text-xs font-semibold">Aktif</span>}
                      </p>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                        {j.points.map((p) => (
                          <li key={p} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs text-muted">
                  {active + 1} dari {nodes.length} · ketuk titik lain untuk berpindah
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
