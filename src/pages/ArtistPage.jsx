import AlbumRow from '../components/AlbumRow'
import ArtistLinks from '../components/ArtistLinks'
import Card from '../components/Card'
import CoverArt from '../components/CoverArt'
import StatCard from '../components/StatCard'
import TrackRow from '../components/TrackRow'
import { albumTotalPlays, albumsByArtist, artists, tracksByArtist } from '../data/music'

const heading = 'mb-3 text-sm font-bold'
const genreStyles = ['border-pink text-pink', 'border-purple text-purple', 'border-green text-green']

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

export default function ArtistPage({ id, go }) {
  const artist = artists[id]

  if (!artist) {
    return (
      <div>
        <p className="text-muted">That artist isn't in your library.</p>
        <button type="button" onClick={() => go('dash')} className="mt-4 font-bold text-accent">
          Back to dashboard
        </button>
      </div>
    )
  }

  const artistTracks = tracksByArtist(id)
  const artistAlbums = albumsByArtist(id)
  const totalPlays = artistTracks.reduce((sum, [, track]) => sum + track.plays, 0)

  return (
    <div>
      <BackButton go={go} />

      <div className="flex flex-wrap gap-8">
        <CoverArt
          src={artist.photo}
          name={artist.name}
          radius="rounded-xl"
          className="aspect-square w-64 border border-line md:w-80"
        />
        <div className="pt-2">
          <span className="text-[11px] font-bold uppercase tracking-wide text-muted">Artist</span>
          <h1 className="mt-1 text-4xl font-bold md:text-5xl">{artist.name}</h1>
          <p className="mt-3 text-muted">
            {artistAlbums.length} {artistAlbums.length === 1 ? 'album' : 'albums'} ·{' '}
            {artistTracks.length} {artistTracks.length === 1 ? 'track' : 'tracks'} scrobbled
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {artist.genre.split(',').map((genre, index) => (
              <span
                key={genre}
                className={`rounded-full border px-3 py-1 text-[11px] font-bold ${genreStyles[index % genreStyles.length]}`}
              >
                {genre.trim()}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <StatCard label="Your plays" value={totalPlays} />
            <StatCard label="Albums" value={artistAlbums.length} />
            <StatCard label="Tracks" value={artistTracks.length} />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className={heading}>Top streamed</h2>
          <Card className="overflow-hidden">
            {artistTracks.map(([key, track], index) => (
              <div key={key} className={index ? 'border-t border-line' : ''}>
                <TrackRow
                  track={track}
                  rank={index + 1}
                  right={`${track.plays} plays`}
                  onClick={() => go('music', key)}
                />
              </div>
            ))}
            {!artistTracks.length && <p className="p-4 text-sm text-muted">No tracks from this artist in your library yet.</p>}
          </Card>
        </section>

        <section>
          <h2 className={heading}>Discography</h2>
          <Card className="overflow-hidden p-1">
            {artistAlbums.map(([key, album]) => (
              <AlbumRow
                key={key}
                album={{ id: key, ...album }}
                right={`${albumTotalPlays(key)} plays`}
                onClick={() => go('album', key)}
              />
            ))}
            {!artistAlbums.length && <p className="p-4 text-sm text-muted">No albums from this artist in your library yet.</p>}
          </Card>
        </section>
      </div>
    </div>
  )
}
