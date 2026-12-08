import CoverArt from './CoverArt'
import { artistLine } from '../data/music'

// A clickable album row used by "More albums", discographies and album lists.
export default function AlbumRow({ album, right, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className="flex w-full items-center gap-3 p-3 text-left hover:bg-fg/5 disabled:hover:bg-transparent"
    >
      <CoverArt src={album.cover} name={album.title} size={40} />
      <span className="min-w-0 flex-1">
        <b className="block truncate text-sm">{album.title}</b>
        <span className="block truncate text-xs text-muted">
          {album.year ? `${album.year} • ` : ''}
          {artistLine(album)}
        </span>
      </span>
      {right && <span className="text-xs text-muted">{right}</span>}
    </button>
  )
}
