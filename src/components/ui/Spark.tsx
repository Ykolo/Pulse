'use client'

interface SparkProps {
  points: number[]
  stroke?: string
}

export function Spark({ points, stroke = '#ededed' }: SparkProps) {
  const max = Math.max(...points)
  const min = Math.min(...points)
  const w = 88
  const h = 22
  const step = w / (points.length - 1)
  const d = points
    .map((p, i) => {
      const x = (i * step).toFixed(1)
      const y = (h - ((p - min) / (max - min || 1)) * h).toFixed(1)
      return (i === 0 ? 'M' : 'L') + x + ' ' + y
    })
    .join(' ')
  const lastY = h - ((points.at(-1)! - min) / (max - min || 1)) * h

  return (
    <svg width={w} height={h} className="overflow-visible">
      <path
        d={d}
        stroke={stroke}
        strokeWidth="1.25"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <circle cx={w} cy={lastY} r="2" fill={stroke} />
    </svg>
  )
}
