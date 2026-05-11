'use client'

export function CardSkeleton() {
  return (
    <div className="rounded-xl border border-line bg-ink-900 p-5 flex flex-col gap-4 h-full animate-pulse">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <div className="h-3 w-24 bg-[#1f1f1f] rounded" />
          <div className="h-4 w-36 bg-[#1f1f1f] rounded mt-2" />
        </div>
        <div className="w-8 h-8 bg-[#1f1f1f] rounded-md" />
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-[#1f1f1f] rounded w-full" />
        <div className="h-3 bg-[#1f1f1f] rounded w-4/5" />
      </div>
      <div className="mt-auto flex items-end justify-between">
        <div className="h-10 w-24 bg-[#1f1f1f] rounded" />
        <div className="h-6 w-20 bg-[#1f1f1f] rounded" />
      </div>
    </div>
  )
}

export function SkeletonGrid() {
  return (
    <div className="grid md:grid-cols-6 lg:grid-cols-12 gap-3 md:gap-4">
      <div className="md:col-span-6 lg:col-span-12">
        <div className="rounded-xl border border-line bg-ink-900 p-5 h-20 animate-pulse" />
      </div>
      {[
        'md:col-span-6 lg:col-span-8',
        'md:col-span-3 lg:col-span-4',
        'md:col-span-3 lg:col-span-4',
        'md:col-span-3 lg:col-span-4',
        'md:col-span-3 lg:col-span-4',
      ].map((span, i) => (
        <div key={i} className={span}>
          <CardSkeleton />
        </div>
      ))}
    </div>
  )
}
