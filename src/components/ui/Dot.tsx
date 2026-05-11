interface DotProps {
  color: string
}

export function Dot({ color }: DotProps) {
  return (
    <span
      className="inline-block w-2 h-2 rounded-full shrink-0"
      style={{ background: color }}
    />
  )
}
