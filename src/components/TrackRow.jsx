import CoverArt from './CoverArt'
import { artistLine } from '../data/music'

export default function TrackRow({ track, rank, right, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      aria-current={active ? 'true' : undefined}
      className="flex w-full items-center gap-3 p-3 text-left hover:bg-fg/5 disabled:hover:bg-transparent"
    >
      {rank !== undefined && <span className={`w-5 text-sm font-bold ${active ? 'text-accent' : ''}`}>{rank}</span>}
      <CoverArt src={track.cover} name={track.title} size={40} className={active ? 'ring-1 ring-accent' : ''} />
      <span className="min-w-0 flex-1">
        <b className="block truncate text-sm">{track.title}</b>
        <span className="block truncate text-xs text-muted">{artistLine(track)}</span>
      </span>
      {right && <span className="text-xs text-muted">{right}</span>}
    </button>
  )
}
