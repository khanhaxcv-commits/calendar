import { useId } from 'react'

/** Toạ độ trong viewBox 360×210: [x, y, tỉ lệ, góc xoay] */
const FLOWERS: [number, number, number, number][] = [
  [338, 24, 1.15, 10],
  [306, 52, 1.0, 40],
  [266, 30, 1.1, -15],
  [236, 10, 0.85, 20],
  [214, 74, 1.25, 0],
  [238, 112, 0.95, 30],
  [176, 94, 1.0, 15],
  [142, 98, 0.8, 50],
  [108, 66, 0.95, -20],
  [96, 142, 1.05, 10],
  [62, 152, 0.85, 0],
  [354, 66, 0.85, -30],
]
const BUDS: [number, number, number][] = [
  [292, 12, -40],
  [222, 138, 20],
  [200, 98, -10],
  [34, 172, -60],
  [112, 160, 30],
  [84, 54, -70],
  [324, 74, 10],
]
const LEAVES: [number, number, number][] = [
  [190, 84, 200],
  [126, 110, 160],
  [322, 42, 230],
  [252, 96, 120],
  [72, 162, 190],
]
/** Cánh hoa rơi */
const PETALS: [number, number, number][] = [
  [176, 136, 30],
  [262, 160, -20],
  [150, 128, 60],
]

const PETAL = 'M0 0 C-6.5 -3.5 -8 -13 0 -16.5 C8 -13 6.5 -3.5 0 0Z'

function Flower({ x, y, s, r, ids }: { x: number; y: number; s: number; r: number; ids: Ids }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={PETAL} transform={`rotate(${a})`} fill={`url(#${ids.petal})`} stroke="#e8a20c" strokeWidth="0.5" />
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2
        const x2 = Math.cos(a) * 6.8
        const y2 = Math.sin(a) * 6.8
        return (
          <g key={i}>
            <line x1="0" y1="0" x2={x2} y2={y2} stroke="#d9480f" strokeWidth="0.7" />
            <circle cx={x2} cy={y2} r="0.9" fill="#b33a0a" />
          </g>
        )
      })}
      <circle r="2.6" fill="#f76707" />
      <circle r="1.2" fill="#ffd43b" />
    </g>
  )
}

function Bud({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx="0" cy="-4" rx="3.6" ry="5.2" fill="#fcc419" stroke="#e8a20c" strokeWidth="0.5" />
      <path d="M-3.4 -1 C-2 2 2 2 3.4 -1 C2 0.8 -2 0.8 -3.4 -1Z" fill="#6b8e23" />
      <path d="M0 1.2 L0 4" stroke="#5b3a29" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  )
}

function Leaf({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M0 0 C4 -4 12 -5 18 0 C12 5 4 4 0 0Z" fill="#74b816" />
      <path d="M1 0 L16 0" stroke="#5c940d" strokeWidth="0.6" />
    </g>
  )
}

interface Ids {
  petal: string
  bark: string
}

/** Cành hoa mai vẽ bằng SVG, đặt ở góc phải trên tờ lịch */
export function MaiBranch({ width }: { width: number }) {
  const uid = useId().replace(/:/g, '')
  const ids: Ids = { petal: `mai-petal-${uid}`, bark: `mai-bark-${uid}` }
  return (
    <svg viewBox="0 0 360 210" width={width} height={(width * 210) / 360} aria-hidden className="overflow-visible">
      <defs>
        <radialGradient id={ids.petal} cx="0.5" cy="0.9" r="1">
          <stop offset="0" stopColor="#ffe066" />
          <stop offset="0.55" stopColor="#ffd43b" />
          <stop offset="1" stopColor="#fab005" />
        </radialGradient>
        <linearGradient id={ids.bark} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#6d4c3a" />
          <stop offset="1" stopColor="#3e2a1f" />
        </linearGradient>
      </defs>

      {/* Thân và nhánh */}
      <g fill="none" stroke={`url(#${ids.bark})`} strokeLinecap="round" strokeLinejoin="round">
        <path d="M380 8 C330 18 270 38 214 72" strokeWidth="8" />
        <path d="M214 72 C170 98 120 112 62 152" strokeWidth="5" />
        <path d="M62 152 C48 162 38 168 24 178" strokeWidth="2.6" />
        <path d="M292 32 C278 20 262 12 240 6" strokeWidth="3.2" />
        <path d="M246 54 C242 82 238 104 224 136" strokeWidth="3" />
        <path d="M156 102 C144 84 128 74 106 66" strokeWidth="2.6" />
        <path d="M122 122 C120 136 118 148 113 158" strokeWidth="2.4" />
        <path d="M330 22 C340 40 348 54 356 70" strokeWidth="2.6" />
      </g>
      {/* mắt gỗ trên thân */}
      <g fill="#3e2a1f" opacity="0.55">
        <ellipse cx="300" cy="33" rx="2.4" ry="1.4" transform="rotate(-20 300 33)" />
        <ellipse cx="190" cy="86" rx="2" ry="1.2" transform="rotate(-30 190 86)" />
      </g>

      {LEAVES.map(([x, y, r], i) => (
        <Leaf key={i} x={x} y={y} r={r} />
      ))}
      {BUDS.map(([x, y, r], i) => (
        <Bud key={i} x={x} y={y} r={r} />
      ))}
      {FLOWERS.map(([x, y, s, r], i) => (
        <Flower key={i} x={x} y={y} s={s} r={r} ids={ids} />
      ))}
      {PETALS.map(([x, y, r], i) => (
        <path key={i} d={PETAL} transform={`translate(${x} ${y}) rotate(${r}) scale(0.55)`} fill={`url(#${ids.petal})`} opacity="0.9" />
      ))}
    </svg>
  )
}
