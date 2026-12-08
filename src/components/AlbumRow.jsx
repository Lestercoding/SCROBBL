import ArtistLinks from './ArtistLinks'
import CoverArt from './CoverArt'

// A clickable album row used by "More albums", discographies and album lists.
export default function AlbumRow({ album, right, onClick }) {
  return (
    <div className="relative flex w-full items-center gap-3 p-3 text-left hover:bg-fg/5">
      {onClick && (
        <button
          type="button"
          onClick={onClick}
          aria-label={`Open ${album.title}`}
          className="absolute inset-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        />
      )}
      <CoverArt src={album.cover} name={album.title} size={40} />
      <span className="min-w-0 flex-1">
        <b className="block truncate text-sm">{album.title}</b>
        <span className="block truncate text-xs text-muted">
          {album.year ? `${album.year} • ` : ''}
          <ArtistLinks ids={album.artists} className="relative z-10" />
        </span>
      </span>
      {right && <span className="text-xs text-muted">{right}</span>}
    </div>
  )
}
