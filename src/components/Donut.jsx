export default function Donut({ data, total, label }) {
  let used = 0
  const stops = data.map((g) => `${g.color} ${used}% ${(used += g.pct)}%`).join(', ')
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="grid h-36 w-36 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(${stops})` }}>
        <div className="grid h-24 w-24 place-items-center rounded-full bg-card text-center">
          <div>
            <b className="block text-2xl">{total}</b>
            <span className="text-xs text-muted">{label}</span>
          </div>
        </div>
      </div>
      <ul className="space-y-2 text-sm">
        {data.map((g) => (
          <li key={g.name} className="flex items-center gap-2">
            <i className="h-2.5 w-2.5 rounded-full" style={{ background: g.color }} />
            {g.name} <span className="text-muted">{g.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
