// Latar hidup bertema eksekutif bisnis, diambil dari isi CV:
// kisi ruang rapat, cahaya emas, grafik pertumbuhan yang tergambar ulang ("Growth & Make Impact"),
// batang grafik yang naik-turun, dan jaringan perusahaan yang saling terhubung.
// Semua animasi CSS (transform/opacity/stroke) dan berhenti bila pengguna memilih "kurangi gerakan".

const nodes = [
  [120, 160], [300, 90], [470, 210], [260, 320], [620, 120], [780, 260], [940, 140], [1080, 300], [880, 420], [560, 380],
] as const
const links = [
  [0, 1], [1, 2], [0, 3], [2, 3], [1, 4], [2, 9], [4, 5], [5, 6], [6, 7], [5, 8], [7, 8], [8, 9], [3, 9],
] as const

const growth = 'M0 560 C 120 540 180 500 260 510 S 400 440 470 450 S 600 360 680 380 S 820 260 900 270 S 1060 140 1200 90'

const bars = [28, 46, 38, 62, 54, 80, 72, 96]

const sparks = Array.from({ length: 12 }, (_, i) => {
  const r = (n: number) => (Math.sin(i * 91.7 + n) + 1) / 2
  return { left: `${Math.round(r(1) * 96 + 2)}%`, h: Math.round(r(2) * 30 + 18), dur: Math.round(r(3) * 10 + 12), delay: -Math.round(r(4) * 20) }
})

export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night">
      <div className="bg-glow left-[-15%] top-[-20%] h-[50vmax] w-[50vmax] bg-[#1b2d55]/70" style={{ animationDuration: '26s' }} />
      <div className="bg-glow right-[-18%] top-[25%] h-[40vmax] w-[40vmax] bg-[#d4ae64]/12" style={{ animationDuration: '32s', animationDelay: '-10s' }} />
      <div className="bg-glow bottom-[-25%] left-[20%] h-[45vmax] w-[45vmax] bg-[#9b2342]/15" style={{ animationDuration: '38s', animationDelay: '-18s' }} />

      <div className="bg-grid absolute inset-0" />

      {/* jaringan perusahaan */}
      <svg className="absolute inset-x-0 top-0 h-[70vh] w-full opacity-60" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            stroke="#d4ae64" strokeOpacity={0.22} strokeWidth={1}
            className="link-flow" style={{ animationDelay: `${-i * 0.7}s` }}
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3.5} fill="#d4ae64" className="node-pulse" style={{ animationDelay: `${-i * 0.45}s` }} />
        ))}
      </svg>

      {/* grafik pertumbuhan + batang */}
      <svg className="absolute inset-x-0 bottom-0 h-[60vh] w-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gl" x1="0" x2="1">
            <stop offset="0" stopColor="#d4ae64" stopOpacity="0" />
            <stop offset="0.5" stopColor="#d4ae64" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ead3a0" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d4ae64" stopOpacity="0.16" />
            <stop offset="1" stopColor="#d4ae64" stopOpacity="0" />
          </linearGradient>
        </defs>
        {bars.map((h, i) => (
          <rect
            key={i}
            x={640 + i * 66} y={600 - h * 3.6} width={34} height={h * 3.6} rx={4}
            fill="url(#gb)" className="rise-bar" style={{ animationDelay: `${-i * 0.8}s` }}
          />
        ))}
        <path d={growth} fill="none" stroke="url(#gl)" strokeWidth={2.5} pathLength={1} className="growth-line" vectorEffect="non-scaling-stroke" />
      </svg>

      {sparks.map((s, i) => (
        <span key={i} className="spark-up" style={{ left: s.left, height: s.h, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#070d1a_95%)]" />
    </div>
  )
}
