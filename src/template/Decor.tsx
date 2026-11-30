import { useId } from 'react'

/** Đèn lồng đỏ treo, toạ độ gốc ở móc treo (đỉnh dây) */
export function Lantern({ size }: { size: number }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 60 150" width={size} height={(size * 150) / 60} aria-hidden className="overflow-visible">
      <defs>
        <radialGradient id={`lb-${id}`} cx="0.38" cy="0.4" r="0.75">
          <stop offset="0" stopColor="#ff6b6b" />
          <stop offset="0.55" stopColor="#e03131" />
          <stop offset="1" stopColor="#a51111" />
        </radialGradient>
        <linearGradient id={`lg-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#c99a2e" />
          <stop offset="0.5" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#b8861f" />
        </linearGradient>
      </defs>
      <line x1="30" y1="0" x2="30" y2="22" stroke="#8a5a1a" strokeWidth="1.4" />
      <rect x="20" y="20" width="20" height="7" rx="2" fill={`url(#lg-${id})`} />
      <ellipse cx="30" cy="58" rx="27" ry="32" fill={`url(#lb-${id})`} />
      {[-17, -8, 0, 8, 17].map((dx) => (
        <path
          key={dx}
          d={`M${30 + dx * 0.35} 27 Q${30 + dx * 1.55} 58 ${30 + dx * 0.35} 89`}
          stroke="#8f1010"
          strokeOpacity="0.45"
          strokeWidth="1.1"
          fill="none"
        />
      ))}
      <ellipse cx="22" cy="46" rx="6" ry="11" fill="#fff" opacity="0.18" />
      <rect x="20" y="88" width="20" height="7" rx="2" fill={`url(#lg-${id})`} />
      <circle cx="30" cy="100" r="3" fill="#f2c14e" />
      {[-4, -2, 0, 2, 4].map((dx) => (
        <line key={dx} x1={30 + dx * 0.4} y1="102" x2={30 + dx} y2="140" stroke="#d6336c" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <rect x="25" y="101" width="10" height="5" rx="1.5" fill={`url(#lg-${id})`} />
    </svg>
  )
}

/** Biển chữ "Tết" hình thoi đỏ viền vàng, có tua rua */
export function TetSign({ size }: { size: number }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 70 150" width={size} height={(size * 150) / 70} aria-hidden className="overflow-visible">
      <defs>
        <linearGradient id={`tr-${id}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f03e3e" />
          <stop offset="1" stopColor="#b01818" />
        </linearGradient>
      </defs>
      <line x1="35" y1="0" x2="35" y2="12" stroke="#8a5a1a" strokeWidth="1.4" />
      <rect x="13" y="16" width="44" height="44" rx="4" transform="rotate(45 35 38)" fill={`url(#tr-${id})`} stroke="#f5c542" strokeWidth="2.4" />
      <rect x="18" y="21" width="34" height="34" rx="3" transform="rotate(45 35 38)" fill="none" stroke="#f5c542" strokeWidth="0.8" />
      <text
        x="35"
        y="46"
        textAnchor="middle"
        fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
        fontWeight="700"
        fontSize="18"
        fill="#ffd43b"
      >
        Tết
      </text>
      <line x1="35" y1="70" x2="35" y2="84" stroke="#c92a2a" strokeWidth="1.4" />
      <circle cx="35" cy="86" r="3.2" fill="#f5c542" />
      {[-3, -1.5, 0, 1.5, 3].map((dx) => (
        <line key={dx} x1={35 + dx * 0.5} y1="89" x2={35 + dx} y2="126" stroke="#e03131" strokeWidth="1.8" strokeLinecap="round" />
      ))}
    </svg>
  )
}

/** Cây bút chì nhỏ cho ô ghi chú */
export function PencilIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z" />
      <path d="M14.5 5.5l3 3" />
    </svg>
  )
}
