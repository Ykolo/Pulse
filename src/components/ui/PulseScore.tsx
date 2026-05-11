'use client'

interface PulseScoreProps {
  score: number
}

export function PulseScore({ score }: PulseScoreProps) {
  const bars = 12
  return (
    <div className="flex items-end gap-2">
      <div
        className="text-[42px] leading-none tracking-tight text-fg"
        style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
      >
        {score}
      </div>
      <div className="flex items-end gap-[3px] h-9 pb-1">
        {Array.from({ length: bars }).map((_, i) => {
          const active = i < Math.round((score / 100) * bars)
          const barH = 6 + i * 1.6
          return (
            <span
              key={i}
              className="w-[3px] rounded-[1px]"
              style={{ height: barH, background: active ? '#ededed' : '#262626' }}
            />
          )
        })}
      </div>
    </div>
  )
}
