import { useEffect, useRef, useState } from 'react'
import CoverArt from './CoverArt'
import { albums, artistLine, artists, tracks } from '../data/music'

// Artists come first so a name search can always open the artist page directly.
const catalogue = [
  ...Object.entries(artists).map(([id, artist]) => ({
    key: `artist:${id}`,
    type: 'Artist',
    label: artist.name,
    sub: artist.genre,
    cover: artist.photo,
    to: ['artist', id],
    terms: `${artist.name} ${artist.genre}`,
  })),
  ...Object.entries(tracks).map(([id, track]) => ({
    key: `song:${id}`,
    type: 'Song',
    label: track.title,
    sub: artistLine(track),
    cover: track.cover,
    to: ['music', id],
    terms: `${track.title} ${track.album} ${artistLine(track)}`,
  })),
  ...Object.entries(albums).map(([id, album]) => ({
    key: `album:${id}`,
    type: 'Album',
    label: album.title,
    sub: `${album.year} • ${artistLine(album)}`,
    cover: album.cover,
    to: ['album', id],
    terms: `${album.title} ${album.year} ${artistLine(album)}`,
  })),
]

export default function SearchBar({ go }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const q = query.trim().toLowerCase()
  const results = q ? catalogue.filter((item) => item.terms.toLowerCase().includes(q)).slice(0, 5) : []

  // Ctrl/Cmd+K focuses search, matching the rest of the app's shortcuts.
  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const choose = (item) => {
    setQuery('')
    go(...item.to)
  }

  return (
    <div className="relative max-w-sm flex-1">
      <input
        ref={inputRef}
        aria-label="Search"
        aria-expanded={!!q}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setQuery('')
          if (event.key === 'Enter' && results[0]) {
            event.preventDefault()
            choose(results[0])
          }
        }}
        placeholder="Search songs, albums, artists..."
        className="w-full rounded-full border border-line bg-card px-4 py-2 text-sm outline-none placeholder:text-muted focus:border-accent"
      />
      {q && (
        <ul role="listbox" className="absolute top-full z-30 mt-2 w-full rounded-2xl border border-line bg-card p-2 shadow-xl">
          {results.length > 0 && (
            <li className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase text-muted" aria-hidden="true">
              Top results
            </li>
          )}
          {results.map((item) => (
            <li key={item.key}>
              <button
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => choose(item)}
                className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-fg/5"
              >
                <CoverArt src={item.cover} name={item.label} size={34} />
                <span className="min-w-0">
                  <b className="block truncate text-sm">{item.label}</b>
                  <span className="block truncate text-xs text-muted">
                    {item.type} • {item.sub}
                  </span>
                </span>
              </button>
            </li>
          ))}
          {!results.length && (
            <li className="px-3 py-3 text-sm text-muted">No matches for "{query}". Try a song, album or artist.</li>
          )}
        </ul>
      )}
    </div>
  )
}
