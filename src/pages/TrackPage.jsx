import AlbumRow from '../components/AlbumRow'
import ArtistLinks from '../components/ArtistLinks'
import Card from '../components/Card'
import CoverArt from '../components/CoverArt'
import StatCard from '../components/StatCard'
import TrackRow from '../components/TrackRow'
import { albumTotalPlays, albums, albumsBy, tracks, tracksInAlbum } from '../data/music'

const heading = 'mb-3 text-sm font-bold'

function BackButton({ go }) {
  return (
    <button
      type="button"
      onClick={() => (window.history.length > 1 ? window.history.back() : go('dash'))}
      className="mb-6 text-sm font-bold text-muted hover:text-fg"
    >
      ← Back
    </button>
  )
}

function NotFound({ go }) {
  return (
    <div>
      <p className="text-muted">That page isn't in your library.</p>
      <button type="button" onClick={() => go('dash')} className="mt-4 font-bold text-accent">
        Back to dashboard
      </button>
    </div>
  )
}

function AlbumList({ title, albums, go, empty }) {
  return (
    <section>
      <h2 className={heading}>{title}</h2>
      <Card className="overflow-hidden p-1">
        {albums.map((album) => (
          <AlbumRow key={album.id} album={album} onClick={() => go('album', album.id)} />
        ))}
        {!albums.length && <p className="p-4 text-sm text-muted">{empty}</p>}
      </Card>
    </section>
  )
}

function TrackDetails({ id, go }) {
  const track = tracks[id]
  if (!track) return <NotFound go={go} />

  const albumTracks = tracksInAlbum(track.albumId)
  const relatedAlbums = albumsBy(id)

  return (
    <div>
      <BackButton go={go} />
      <div className="flex flex-wrap gap-8">
        <CoverArt src={track.cover} name={`${track.album} cover`} radius="rounded-xl" className="aspect-square w-64 border border-line md:w-80" />
        <div className="pt-2">
          <span className="text-[11px] font-bold uppercase tracking-wide text-muted">Track</span>
          <h1 className="mt-1 text-4xl font-bold md:text-5xl">{track.title}</h1>
          <ArtistLinks ids={track.artists} className="mt-3 block text-xl font-semibold text-accent" linkClass="hover:underline" />
          <p className="mt-2 text-muted">
            From{' '}
            <button type="button" onClick={() => go('album', track.albumId)} className="font-semibold text-fg hover:text-accent hover:underline">
              {track.album}
            </button>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <StatCard label="Your plays" value={track.plays} />
            <StatCard label="Album plays" value={albumTotalPlays(track.albumId)} />
            <StatCard label="Tracks on album" value={albumTracks.length} />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className={heading}>More from {track.album}</h2>
          <Card className="overflow-hidden">
            {albumTracks.map(([key, t], i) => (
              <div key={key} className={i ? 'border-t border-line' : ''}>
                <TrackRow track={t} rank={i + 1} active={key === id} right={`${t.plays} plays`} onClick={() => go('music', key)} />
              </div>
            ))}
            {!albumTracks.length && <p className="p-4 text-sm text-muted">No tracks from this album in your library yet.</p>}
          </Card>
        </section>
        <AlbumList
          title={<>More albums by <ArtistLinks ids={track.artists} /></>}
          albums={relatedAlbums}
          go={go}
          empty="No other albums by this artist in your library yet."
        />
      </div>
    </div>
  )
}

function AlbumDetails({ id, go }) {
  const album = albums[id]
  if (!album) return <NotFound go={go} />

  const albumTracks = tracksInAlbum(id)
  const relatedAlbums = albumsBy(id)

  return (
    <div>
      <BackButton go={go} />
      <div className="flex flex-wrap gap-8">
        <CoverArt src={album.cover} name={`${album.title} cover`} radius="rounded-xl" className="aspect-square w-64 border border-line md:w-80" />
        <div className="pt-2">
          <span className="text-[11px] font-bold uppercase tracking-wide text-muted">Album</span>
          <h1 className="mt-1 text-4xl font-bold md:text-5xl">{album.title}</h1>
          <ArtistLinks ids={album.artists} className="mt-3 block text-xl font-semibold text-accent" linkClass="hover:underline" />
          <p className="mt-2 text-muted">{album.year}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <StatCard label="Your plays" value={albumTotalPlays(id)} />
            <StatCard label="Tracks" value={albumTracks.length} />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className={heading}>Tracklist</h2>
          <Card className="overflow-hidden">
            {albumTracks.map(([key, t], i) => (
              <div key={key} className={i ? 'border-t border-line' : ''}>
                <TrackRow track={t} rank={i + 1} right={`${t.plays} plays`} onClick={() => go('music', key)} />
              </div>
            ))}
            {!albumTracks.length && <p className="p-4 text-sm text-muted">No tracks from this album in your library yet.</p>}
          </Card>
        </section>
        <AlbumList
          title={<>More albums by <ArtistLinks ids={album.artists} /></>}
          albums={relatedAlbums}
          go={go}
          empty="No other albums by this artist in your library yet."
        />
      </div>
    </div>
  )
}

export default function TrackPage({ id, kind = 'music', go }) {
  if (kind === 'album' || (!tracks[id] && albums[id])) return <AlbumDetails id={id} go={go} />
  return <TrackDetails id={id} go={go} />
}
