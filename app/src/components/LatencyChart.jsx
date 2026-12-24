import React from 'react'

const stages = [
  ['Baseline', '8.9'],
  ['Licence caching and second replica', '5.9'],
  ['Connection optimization', '4.0'],
  ['Third replica', '2.5'],
  ['Initial menu optimization', '0.94'],
  ['Complete menu optimization', '0.51'],
  ['Final PgBouncer configuration', '0.53'],
]

export default function LatencyChart({ compact = false }) {
  const rows = compact ? [stages[0], ['Final', stages.at(-1)[1]]] : stages
  return (
    <figure className={compact ? 'mt-auto rounded-lg bg-white/[.035] p-4' : 'my-8'}>
      <figcaption className="text-sm text-white/80 mb-3">Page p95 · 30 companies · Rapid-click UAT</figcaption>
      <ol className="space-y-3 text-sm">
        {rows.map(([label, seconds]) => (
          <li key={label}>
            <div className="flex justify-between gap-3">
              {label}<span className="whitespace-nowrap tabular-nums text-cyan-200">{seconds} s</span>
            </div>
            <div aria-hidden="true" className="mt-1 bg-white/10">
              <div className="h-1.5 bg-cyan-200" style={{width: seconds / stages[0][1] * 100 + '%'}} />
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}
