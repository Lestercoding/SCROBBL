import { artists } from '../data/music'

// Renders one or more artist names as links to their artist pages.
// Stop propagation so links still work inside clickable rows and cards.
export default function ArtistLinks({ ids = [], className = '', linkClass = 'hover:text-accent hover:underline' }) {
  return (
    <span className={className}>
      {ids.map((id, index) => {
        const artist = artists[id]
        if (!artist) return null
        return (
          <span key={id}>
            {index > 0 && ' & '}
            <a
              href={`#artist/${encodeURIComponent(id)}`}
              onClick={(event) => event.stopPropagation()}
              className={linkClass}
            >
              {artist.name}
            </a>
          </span>
        )
      })}
    </span>
  )
}
