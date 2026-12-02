import type { SVGProps } from 'react'

/** Ilustrações vetoriais leves usadas no parallax (nítidas em qualquer tela). */

const crumbs = [
  [38, 52],
  [54, 70],
  [46, 88],
  [66, 96],
  [30, 78],
  [60, 56],
  [74, 80],
  [40, 104],
  [56, 112],
  [26, 98],
  [70, 108],
  [48, 40],
]

export function CoxinhaArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 130" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="cx-body" cx="38%" cy="55%" r="70%">
          <stop offset="0%" stopColor="#ffc45c" />
          <stop offset="55%" stopColor="#e08a22" />
          <stop offset="100%" stopColor="#9a4f0c" />
        </radialGradient>
      </defs>
      <path
        d="M50 4C56 22 92 66 92 92c0 22-19 34-42 34S8 114 8 92C8 66 44 22 50 4Z"
        fill="url(#cx-body)"
      />
      {crumbs.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.2 : 1.5} fill="#8a450b" opacity={0.45} />
      ))}
      <ellipse cx="34" cy="70" rx="8" ry="16" fill="#fff3c4" opacity="0.35" transform="rotate(18 34 70)" />
    </svg>
  )
}

export function BolinhaArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="bq-body" cx="36%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#ffd77a" />
          <stop offset="55%" stopColor="#e6971f" />
          <stop offset="100%" stopColor="#97510d" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#bq-body)" />
      {crumbs.map(([x, y], i) => (
        <circle key={i} cx={x * 0.9 + 5} cy={y * 0.7 - 4} r={1.7} fill="#8a450b" opacity={0.4} />
      ))}
      <ellipse cx="34" cy="30" rx="12" ry="8" fill="#fff6d6" opacity="0.45" transform="rotate(-25 34 30)" />
    </svg>
  )
}
