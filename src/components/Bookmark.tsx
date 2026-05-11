'use client'

import { useState } from 'react'
import { Icons } from './icons'

interface BookmarkProps {
  on: boolean
  onClick: () => void
}

export function Bookmark({ on, onClick }: BookmarkProps) {
  const [pop, setPop] = useState(false)

  function handleClick(e: React.MouseEvent) {
    e.stopPropagation()
    setPop(false)
    requestAnimationFrame(() => setPop(true))
    onClick()
  }

  return (
    <button
      onClick={handleClick}
      className={`spring shrink-0 w-8 h-8 rounded-md border border-line bg-ink-900 hover:border-line-strong flex items-center justify-center ${on ? 'text-fg' : 'text-fg-dim hover:text-fg'}`}
      aria-label="bookmark"
    >
      <span
        className={pop ? 'bm-pop inline-flex' : 'inline-flex'}
        onAnimationEnd={() => setPop(false)}
      >
        {on
          ? Icons.bookmarkFill({ width: 14, height: 14 })
          : Icons.bookmark({ width: 14, height: 14 })}
      </span>
    </button>
  )
}
