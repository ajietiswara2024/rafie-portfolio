import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowUpRight,
  Download,
  Briefcase,
  Compass,
  Film,
  GraduationCap,
  Handshake,
  Heart,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Phone,
  Plane,
  Search,
  Sprout,
  Truck,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Background from './components/Background'
import Ecosystem from './components/Ecosystem'
import { CursorGlow, Intro, MaskWords, Tilt } from './components/Effects'
import Journey, { Statement } from './components/Journey'
import { Reveal, SectionHeading, ease, introDelay as D } from './components/ui'
import {
  associations,
  categories,
  cvFile,
  education,
  experience,
  organizations,
  profile,
  sectors,
  skills,
  stats,
  tools,
  type Category,
} from './data/profile'

const iconMap: Record<string, LucideIcon> = {
  truck: Truck,
  mountain: Mountain,
  sprout: Sprout,
  plane: Plane,
  film: Film,
  heart: Heart,
  lightbulb: Lightbulb,
  compass: Compass,
  handshake: Handshake,
  wallet: Wallet,
  search: Search,
}

const nav = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#pengalaman', label: 'Pengalaman' },
  { href: '#ekosistem', label: 'Ekosistem' },
  { href: '#perjalanan', label: 'Perjalanan' },
  { href: '#kontak', label: 'Kontak' },
]

const waLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Halo Pak Rafie, saya ingin berdiskusi terkait kerja sama.')}`

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [text, setText] = useState(value)
  useEffect(() => {
    const m = value.match(/\d+/)
    if (!m || !inView || reduce) return
    const suffix = value.slice((m.index ?? 0) + m[0].length)
    const c = animate(0, Number(m[0]), { duration: 1.6, ease, onUpdate: (v) => setText(Math.round(v) + suffix) })
    return () => c.stop()
  }, [inView, reduce, value])
  return <span ref={ref}>{text}</span>
}

function RotatingWords({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2600)
    return () => clearInterval(t)
  }, [words.length, reduce])
  return (
    <span className="relative inline-block">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.35, ease }}
          className="inline-block whitespace-nowrap text-gold"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
    />
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line/70 bg-night/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#beranda" className="flex items-center gap-2.5 font-display text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/50 text-sm text-gold">RI</span>
          <span>{profile.shortName}</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted transition hover:text-gold">
              {n.label}
            </a>
          ))}
          <a href={waLink} target="_blank" rel="noreferrer" className="btn-gold !py-2">
            Hubungi
          </a>
        </nav>
        <button
          className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink transition hover:text-gold md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-hp"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            id="menu-hp"
            className="overflow-hidden md:hidden"
          >
            <div className="container-x flex flex-col gap-1 pb-5">
              {nav.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 text-ink hover:bg-navy-2">
                  {n.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  return (
    <section id="beranda" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: D, ease }} className="eyebrow">
            {profile.tagline}
          </motion.p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl" aria-label="M. Rafie Izas">
            <MaskWords
              delay={D + 0.1}
              words={[{ text: 'M.' }, { text: 'Rafie', className: 'text-gold-grad' }, { text: 'Izas', className: 'text-gold-grad' }]}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: D + 0.45 }}
            className="mt-5 text-lg text-ink sm:text-xl"
          >
            <RotatingWords words={profile.roles} />
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: D + 0.55, ease }}
            className="mt-5 max-w-xl leading-relaxed text-muted"
          >
            Memimpin dan mengembangkan perusahaan di bidang logistik, material, agro, hingga peternakan. Saat ini menjabat Chief Business
            Development Officer di PT. Talenta Potensia Berdaya dan Direktur Utama di beberapa perusahaan grup Kajao.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: D + 0.65, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href={waLink} target="_blank" rel="noreferrer" className="btn-gold">
              <MessageCircle size={18} /> Diskusi Kerja Sama
            </a>
            <a href={cvFile} download className="btn-ghost">
              <Download size={16} /> Unduh CV
            </a>
          </motion.div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} className="text-gold" /> {profile.location}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: D + 0.2, ease }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div aria-hidden className="spin-slow absolute top-1/2 left-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/25" />
          <div aria-hidden className="spin-rev absolute top-1/2 left-1/2 -z-10 h-[106%] w-[106%] -translate-x-1/2 -translate-y-1/2">
            <span className="absolute top-0 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_18px_#d4ae64]" />
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-maroon" />
          </div>
          <Tilt className="relative overflow-hidden rounded-[2rem] border border-gold/30 p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            <img
              src={profile.photo}
              alt="Foto M. Rafie Izas"
              width={960}
              height={1280}
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[50%_45%]"
              fetchPriority="high"
            />
          </Tilt>
          <div className="bob card absolute -top-5 -right-3 px-4 py-3 sm:-right-8" style={{ animationDelay: '-3s' }}>
            <p className="font-display text-2xl font-semibold text-gold">3×</p>
            <p className="text-xs text-muted">Direktur Utama</p>
          </div>
          <div className="bob card absolute -bottom-6 -left-4 flex items-center gap-3 px-4 py-3 sm:-left-10">
            <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-gold" />
            <div>
              <p className="text-xs text-muted">Saat ini</p>
              <p className="text-sm font-semibold">Chief Business Development Officer</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="container-x mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="card px-5 py-6">
            <p className="font-display text-4xl font-semibold text-gold">
              <CountUp value={s.value} />
            </p>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CompanyMarquee() {
  const names = [...new Set(experience.map((j) => j.company))]
  return (
    <div className="marquee relative overflow-hidden border-y border-line/80 bg-navy/70 py-5 backdrop-blur" aria-label="Perusahaan dan lembaga">
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {names.map((n) => (
              <li key={n} className="flex items-center gap-8 pr-8 font-display text-lg whitespace-nowrap text-ink/80">
                {n}
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="tentang" className="py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Tentang" title="Bertumbuh & berdampak bersama." />
          <Reveal>
            <p className="text-lg leading-relaxed text-ink/90">{profile.about}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 space-y-4">
            <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-gold uppercase">
              <GraduationCap size={18} /> Pendidikan
            </p>
            {education.map((e) => (
              <div key={e.school} className="card flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-semibold">{e.school}</p>
                  <p className="mt-1 text-sm text-muted">
                    {e.detail} · {e.place}
                  </p>
                </div>
                <span className="shrink-0 text-sm text-gold">{e.period}</span>
              </div>
            ))}
          </Reveal>
        </div>
        <div>
          <Reveal>
            <p className="mb-5 text-sm font-semibold tracking-wide text-gold uppercase">Sektor yang digeluti</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {sectors.map((s, i) => {
              const Icon = iconMap[s.icon]
              return (
                <Reveal key={s.label} delay={i * 0.06} className="card group p-5 transition hover:-translate-y-1 hover:border-gold/60">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-night">
                    <Icon size={20} />
                  </span>
                  <p className="mt-4 font-semibold">{s.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.note}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const [cat, setCat] = useState<Category | 'semua'>('semua')
  const list = experience.filter((j) => cat === 'semua' || j.category === cat)
  return (
    <section id="pengalaman" className="py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Pengalaman Kerja"
          title="Rekam jejak memimpin & membangun perusahaan."
          text="Sejak 2016 berkiprah di berbagai perusahaan keluarga dan mitra, dari posisi front desk hingga direktur utama dan komisaris utama."
        />
        <div className="mb-10 flex flex-wrap gap-2" role="tablist">
          {categories.map((c) => {
            const n = c.id === 'semua' ? experience.length : experience.filter((j) => j.category === c.id).length
            const active = cat === c.id
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c.id)}
                className={`relative min-h-11 rounded-full border px-4 py-2 text-sm transition ${
                  active ? 'border-gold text-night' : 'border-line text-muted hover:border-gold/60 hover:text-ink'
                }`}
              >
                {active && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-gold" transition={{ duration: 0.35, ease }} />}
                {c.label} <span className="opacity-70">({n})</span>
              </button>
            )
          })}
        </div>

        <div className="relative">
          <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-gold/70 via-line to-transparent md:left-1/2" />
          <motion.ol layout className="space-y-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((j, i) => (
                <motion.li
                  key={j.company + j.role}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease }}
                  className={`relative pl-8 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-10' : 'md:pr-10'}`}
                >
                  <span
                    aria-hidden
                    className={`absolute top-6 left-0 h-[15px] w-[15px] rounded-full border-2 border-night ${
                      j.current ? 'pulse-dot bg-gold' : 'bg-muted'
                    } ${i % 2 ? 'md:-left-[7.5px]' : 'md:right-[-7.5px] md:left-auto'}`}
                  />
                  <div className="card p-6 transition hover:border-gold/50">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-gold">{j.period}</span>
                      {j.current && <span className="rounded-full bg-gold/15 px-2 py-0.5 font-semibold text-gold">Aktif</span>}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold">{j.company}</h3>
                    {j.role && (
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-gold-soft">
                        <Briefcase size={15} /> {j.role}
                      </p>
                    )}
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                      {j.points.map((p) => (
                        <li key={p} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ol>
        </div>
      </div>
    </section>
  )
}

function Organizations() {
  return (
    <section id="organisasi" className="py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Organisasi & Asosiasi"
          title="Aktif berorganisasi sejak bangku sekolah."
          text="Dari mendirikan taman baca di kampung halaman hingga memimpin bidang ekonomi di HIPMI PT Universitas Bosowa."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {organizations.map((o, i) => (
            <Reveal key={o.name} delay={(i % 2) * 0.06} className="card p-5">
              <p className="flex gap-3 font-semibold">
                <Users size={18} className="mt-0.5 shrink-0 text-gold" /> {o.name}
              </p>
              <ul className="mt-3 space-y-1.5 pl-[30px]">
                {o.roles.map((r) => (
                  <li key={r.title} className="flex flex-wrap justify-between gap-x-4 text-sm">
                    <span className="text-ink/85">{r.title}</span>
                    <span className="text-gold">{r.period}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <p className="mb-4 text-sm font-semibold tracking-wide text-gold uppercase">Anggota Asosiasi</p>
          <div className="flex flex-wrap gap-3">
            {associations.map((a) => (
              <span key={a} className="rounded-full border border-gold/40 bg-gold/5 px-4 py-2 text-sm">
                {a}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="keahlian" className="py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Keterampilan" title="Kemampuan yang dibawa ke setiap meja kerja." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <Reveal key={s.title} delay={i * 0.06} className="card p-6">
                <Icon className="text-gold" size={24} />
                <p className="mt-4 font-semibold">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            )
          })}
          <Reveal delay={0.3} className="card p-6 sm:col-span-2 lg:col-span-1">
            <p className="font-semibold">Software & Desain</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="rounded-md border border-line bg-navy-2 px-2.5 py-1 text-xs text-ink/85">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const items = [
    { icon: MessageCircle, label: 'WhatsApp', value: profile.phone, href: waLink },
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Telepon', value: profile.phone, href: `tel:+${profile.whatsapp}` },
    { icon: Download, label: 'Curriculum Vitae', value: 'Unduh CV (PDF)', href: cvFile },
  ]
  return (
    <section id="kontak" className="py-24">
      <div className="container-x">
        <Reveal className="card relative overflow-hidden p-8 sm:p-14">
          <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-maroon/25 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Kontak</p>
              <h2 className="section-title mt-3">
                Mari bertumbuh & <span className="text-gold-grad">berdampak bersama.</span>
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted">
                Terbuka untuk diskusi kerja sama bisnis, kemitraan, investasi, maupun kegiatan sosial dan organisasi.
              </p>
            </div>
            <div className="space-y-3">
              {items.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  download={c.href === cvFile ? true : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-line bg-night/40 p-4 transition hover:border-gold"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-gold/10 text-gold">
                    <c.icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted">{c.label}</span>
                    <span className="block truncate font-medium">{c.value}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-muted transition group-hover:text-gold" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#tentang" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-night">
        Lewati ke konten
      </a>
      <Intro />
      <ScrollProgress />
      <CursorGlow />
      <Background />
      <Header />
      <main>
        <Hero />
        <CompanyMarquee />
        <Statement />
        <About />
        <Ecosystem />
        <Journey />
        <Experience />
        <Organizations />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-line/70 py-8">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-display text-gold italic">“{profile.tagline}”</p>
        </div>
      </footer>
    </>
  )
}
