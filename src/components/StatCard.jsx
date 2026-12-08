import Card from './Card'

export default function StatCard({ label, value, note, noteClass = 'text-muted' }) {
  return (
    <Card className="p-5">
      <span className="text-xs font-bold text-muted">{label}</span>
      <b className="mt-2 block text-3xl">{value}</b>
      {note && <span className={`text-xs ${noteClass}`}>{note}</span>}
    </Card>
  )
}
