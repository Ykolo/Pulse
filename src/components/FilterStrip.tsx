'use client'

import type { Strings } from '@/lib/i18n'
import type { Filter, Range } from '@/lib/store'

interface FilterStripProps {
  t: Strings
  range: Range
  setRange: (r: Range) => void
  filter: Filter
  setFilter: (f: Filter) => void
}

export function FilterStrip({ t, range, setRange, filter, setFilter }: FilterStripProps) {
  const ranges: [Range, string][] = [
    ['today', t.range_today],
    ['week', t.range_week],
    ['month', t.range_month],
  ]
  const filters: [Filter, string][] = [
    ['all', t.filter_all],
    ['rising', t.filter_rising],
    ['new', t.filter_new],
    ['starred', t.filter_starred],
  ]

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex h-8 rounded-md border border-line bg-ink-900 p-0.5">
        {ranges.map(([k, l]) => (
          <button
            key={k}
            onClick={() => setRange(k)}
            className={`spring px-2.5 text-[11.5px] rounded-[5px] ${range === k ? 'bg-[#181818] text-fg' : 'text-fg-dim hover:text-fg'}`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="flex h-8 rounded-md border border-line bg-ink-900 p-0.5">
        {filters.map(([k, l]) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={`spring px-2.5 text-[11.5px] rounded-[5px] ${filter === k ? 'bg-[#181818] text-fg' : 'text-fg-dim hover:text-fg'}`}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}
