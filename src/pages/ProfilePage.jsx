import { useState } from 'react'
import Card from '../components/Card'
import CoverArt from '../components/CoverArt'
import Modal from '../components/Modal'
import TrackRow from '../components/TrackRow'
import { latest, tracks } from '../data/music'
import { followers, pins, profile } from '../data/app'

const badges = [['Top 1% Twenty One Pilots', 'border-green text-green'], ['Night owl', 'border-purple text-purple']]

export default function ProfilePage({ go }) {
  const [showFollowers, setShowFollowers] = useState(false)

  return (
    <div>
      {showFollowers && (
        <Modal title={`Followers · ${followers.length}`} onClose={() => setShowFollowers(false)}>
          <ul className="space-y-2">
            {followers.map((name) => (
              <li key={name} className="flex items-center gap-3 text-sm">
                <CoverArt name={name} size={32} round />
                {name}
              </li>
            ))}
          </ul>
        </Modal>
      )}

      <div className="relative overflow-hidden rounded-2xl bg-line">
        <img src={profile.banner} alt="" className="h-40 w-full object-cover object-center md:h-56" />
      </div>

      <div className="-mt-12 flex items-end gap-4 px-4 md:px-8">
        <img src={profile.avatar} alt={profile.username} className="h-24 w-24 rounded-full border-4 border-bg object-cover md:h-32 md:w-32" />
        <div className="flex flex-1 flex-wrap items-center justify-between gap-3 pb-2">
          <h1 className="text-2xl font-bold md:text-3xl">{profile.username}</h1>
          <button
            type="button"
            onClick={() => setShowFollowers(true)}
            className="rounded-full border border-muted px-4 py-1.5 text-sm hover:border-accent"
          >
            <b>{followers.length}</b> followers
          </button>
        </div>
      </div>

      <div className="mt-3 px-4 md:px-8">
        <p className="max-w-xl text-sm text-muted">{profile.bio}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {badges.map(([text, style]) => (
            <span key={text} className={`rounded-full border px-3 py-1 text-xs font-bold ${style}`}>
              {text}
            </span>
          ))}
        </div>
      </div>

      <section className="mt-10">
        <h2 className="mb-3 text-sm font-bold">Pinned favorites</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {pins.map(({ albumId, album, artist, cover }) => (
            <Card key={albumId} onClick={() => go('album', albumId)} className="p-3">
              <CoverArt src={cover} name={album} radius="rounded-lg" className="aspect-square w-full" />
              <b className="mt-3 block truncate text-sm">{album}</b>
              <span className="block truncate text-xs text-muted">{artist}</span>
              <span className="mt-2 block text-[11px] font-bold text-accent">View album →</span>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-sm font-bold">Latest scrobbles</h2>
        <Card className="overflow-hidden">
          {latest.slice(0, 5).map(([id, ago], i) => (
            <div key={id} className={i ? 'border-t border-line' : ''}>
              <TrackRow track={tracks[id]} right={ago} onClick={() => go('music', id)} />
            </div>
          ))}
        </Card>
      </section>
    </div>
  )
}
