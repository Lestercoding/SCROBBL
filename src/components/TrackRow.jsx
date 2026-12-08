import ArtistLinks from './ArtistLinks'
import CoverArt from './CoverArt'

export default function TrackRow({ track, rank, right, active = false, onClick }) {
  return (
    <div
      aria-current={active ? 'true' : undefined}
      className="relative flex w-full items-center gap-3 p-3 text-left hover:bg-fg/5"
    >
      {onClick && (
        <button
          type="button"
          onClick={onClick}
          aria-label={`Open ${track.title}`}
          className="absolute inset-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        />
      )}
      {rank !== undefined && <span className={`w-5 text-sm font-bold ${active ? 'text-accent' : ''}`}>{rank}</span>}
      <CoverArt src={track.cover} name={track.title} size={40} className={active ? 'ring-1 ring-accent' : ''} />
      <span className="min-w-0 flex-1">
        <b className="block truncate text-sm">{track.title}</b>
        <ArtistLinks ids={track.artists} className="relative z-10 block truncate text-xs text-muted" />
      </span>
      {right && <span className="text-xs text-muted">{right}</span>}
    </div>
  )
}
