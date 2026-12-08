import { albums, albumTotalPlays, artists, topArtists, topTracks, tracks } from './music'
import { genres, profile, timeframeScale } from './app'

const MONTHS_SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
const MONTHS_LONG = [
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
]

function reportDate(timeframe) {
  const today = new Date()
  const year = String(today.getFullYear())

  if (timeframe === 'Day') return [`${MONTHS_SHORT[today.getMonth()]} ${today.getDate()}`, year]

  if (timeframe === 'Week') {
    const start = new Date(today)
    start.setDate(today.getDate() - 6)
    const first = `${MONTHS_SHORT[start.getMonth()]} ${start.getDate()}`
    const last = `${MONTHS_SHORT[today.getMonth()]} ${today.getDate()}`
    return [`${first} - ${last}`, year]
  }

  if (timeframe === 'Month') return [MONTHS_LONG[today.getMonth()], year]

  return [year, '']
}

function savedAvatar() {
  try {
    return JSON.parse(localStorage.getItem('scrobbl.profile-photos'))?.avatar || profile.avatar
  } catch {
    return profile.avatar
  }
}

export function buildReport(timeframe = 'Week') {
  const scale = timeframeScale[timeframe] ?? 1
  const count = Math.max(1, Math.round(140 * scale))
  const minutes = Math.max(1, Math.round(18.5 * 60 * scale))
  const topAlbum = Object.entries(albums)
    .map(([id, album]) => ({ id, ...album, plays: albumTotalPlays(id) }))
    .sort((a, b) => b.plays - a.plays)[0]
  const favoriteArtist = artists[topArtists[0][0]]

  return {
    timeframe,
    count,
    minutes,
    date: reportDate(timeframe),
    username: profile.username,
    avatar: savedAvatar(),
    badge: `Top 1% ${favoriteArtist.name}`,
    topTracks: topTracks.slice(0, 4).map(([id]) => {
      const track = tracks[id]
      return {
        ...track,
        id,
        artist: track.artists.map((artistId) => artists[artistId].name).join(' & '),
      }
    }),
    topAlbum: {
      ...topAlbum,
      artist: topAlbum.artists.map((artistId) => artists[artistId].name).join(' & '),
    },
    genres,
    code: 'SCROBBL-0X9A',
  }
}
