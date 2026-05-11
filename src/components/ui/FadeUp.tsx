'use client'

interface FadeUpProps {
  delay?: number
  children: React.ReactNode
  className?: string
}

export function FadeUp({ delay = 0, children, className = '' }: FadeUpProps) {
  return (
    <div className={`fade-up ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
