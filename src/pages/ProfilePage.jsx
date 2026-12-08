import { useState } from 'react'
import ArtistLinks from '../components/ArtistLinks'
import Card from '../components/Card'
import CoverArt from '../components/CoverArt'
import Modal from '../components/Modal'
import TrackRow from '../components/TrackRow'
import { albums, latest, tracks } from '../data/music'
import { followers, pins, profile } from '../data/app'

const badges = [['Top 1% Twenty One Pilots', 'border-green text-green'], ['Night owl', 'border-purple text-purple']]
const PHOTO_KEY = 'scrobbl.profile-photos'

function loadPhotos() {
  const fallback = { banner: profile.banner, avatar: profile.avatar }
  try {
    const saved = JSON.parse(localStorage.getItem(PHOTO_KEY))
    return { banner: saved?.banner || fallback.banner, avatar: saved?.avatar || fallback.avatar }
  } catch {
    return fallback
  }
}

// Shrink photos before storing them so a camera-sized image fits in localStorage.
function resizePhoto(file, maxSize) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(image.width, image.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(image.width * scale)
      canvas.height = Math.round(image.height * scale)
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.88))
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read that image'))
    }
    image.src = url
  })
}

export default function ProfilePage({ go }) {
  const [showFollowers, setShowFollowers] = useState(false)
  const [photos, setPhotos] = useState(loadPhotos)
  const [photoError, setPhotoError] = useState('')

  const changePhoto = async (event, key) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError('Choose an image file, like a JPG or PNG.')
      return
    }
    try {
      const data = await resizePhoto(file, key === 'banner' ? 1920 : 512)
      const next = { ...photos, [key]: data }
      setPhotos(next)
      setPhotoError('')
      try {
        localStorage.setItem(PHOTO_KEY, JSON.stringify(next))
      } catch {
        setPhotoError('The photo changed for this visit, but it was too large to remember after a reload.')
      }
    } catch {
      setPhotoError('Could not read that image. Try another JPG or PNG.')
    }
  }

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
        <img src={photos.banner} alt="" className="h-40 w-full object-cover object-center md:h-56" />
        <label className="absolute bottom-3 right-3 cursor-pointer rounded-full border border-line bg-bg/85 px-4 py-2 text-xs font-bold backdrop-blur transition-colors hover:border-accent hover:text-accent focus-within:outline focus-within:outline-2 focus-within:outline-accent">
          Change banner
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            aria-label="Change banner photo"
            onChange={(event) => changePhoto(event, 'banner')}
          />
        </label>
      </div>

      <div className="-mt-12 flex items-end gap-4 px-4 md:px-8">
        <div className="relative z-10 shrink-0">
          <img
            src={photos.avatar}
            alt={profile.username}
            className="h-24 w-24 rounded-full border-4 border-bg object-cover md:h-32 md:w-32"
          />
          <label
            title="Change profile photo"
            className="absolute -bottom-1 -right-1 grid h-9 w-9 cursor-pointer place-items-center rounded-full border-2 border-line bg-card text-base shadow-lg transition-colors hover:border-accent hover:text-accent focus-within:outline focus-within:outline-2 focus-within:outline-accent"
          >
            ✎
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label="Change profile photo"
              onChange={(event) => changePhoto(event, 'avatar')}
            />
          </label>
        </div>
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
        {photoError && (
          <p role="alert" className="mt-2 text-xs text-pink">
            {photoError}
          </p>
        )}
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
          {pins.map(({ albumId, album, cover }) => (
            <Card key={albumId} className="relative p-3 transition-colors hover:border-accent">
              <a
                href={`#album/${albumId}`}
                aria-label={`Open ${album}`}
                className="absolute inset-0 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              />
              <CoverArt src={cover} name={album} radius="rounded-lg" className="aspect-square w-full" />
              <b className="mt-3 block truncate text-sm">{album}</b>
              <ArtistLinks
                ids={albums[albumId]?.artists || []}
                className="relative z-10 block truncate text-xs text-muted"
              />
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
