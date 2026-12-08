import { artistPhoto, cover } from './images'

// Artist photos live with the rest of the artwork; CoverArt shows initials as a fallback.
export const artists = {
  top: { name: 'Twenty One Pilots', genre: 'Alternative, Rock', photo: artistPhoto('21p') },
  ptv: { name: 'Pierce the Veil', genre: 'Post-Hardcore', photo: artistPhoto('ptv') },
  sanz: { name: 'San-Z', genre: 'Electronic', photo: artistPhoto('sanz') },
  hoyo: { name: 'HOYO-Mix', genre: 'Soundtrack, Electronic', photo: artistPhoto('hoyomix') },
  yoru: { name: 'Yorushika', genre: 'J-Pop, J-Rock', photo: artistPhoto('yorushika') },
  udc: { name: 'UNDEAD CORPORATION', genre: 'Metal, Doujin', photo: artistPhoto('udc') },
  atl: { name: 'All Time Low', genre: 'Pop Punk, Alt Rock', photo: artistPhoto('atl') },
}

export const albums = {
  breach: { title: 'Breach', artists: ['top'], cover: cover('breach'), year: 2025 },
  clancy: { title: 'Clancy', artists: ['top'], cover: cover('clancy'), year: 2024 },
  trench: { title: 'Trench', artists: ['top'], cover: cover('trench'), year: 2018 },
  vessel: { title: 'Vessel', artists: ['top'], cover: cover('vessel'), year: 2013 },
  selfish: { title: 'Selfish Machines', artists: ['ptv'], cover: cover('selfish'), year: 2010 },
  collide: { title: 'Collide with the Sky', artists: ['ptv'], cover: cover('collide'), year: 2012 },
  sunny: { title: 'Sunny', artists: ['yoru'], cover: cover('sunny'), year: 2024 },
  second: { title: 'Second Person', artists: ['yoru'], cover: cover('second'), year: 2023 },
  'bite-single': { title: 'BITE! - Single', artists: ['sanz', 'hoyo'], cover: cover('bite'), year: 2024 },
  'sixth-street': { title: 'Sixth Street Beats', artists: ['sanz'], cover: cover('new-eridu'), year: 2024 },
  'new-eridu': { title: 'New Eridu Soundscape', artists: ['hoyo'], cover: cover('new-eridu'), year: 2024 },
  'flash-back': { title: 'Flash Back', artists: ['udc'], cover: cover('sad'), year: 2016 },
  od: { title: 'O.D.', artists: ['udc'], cover: cover('od'), year: 2014 },
  umbrella: { title: 'Umbrella', artists: ['atl'], cover: cover('umb'), year: 2009 },
  'nothing-personal': { title: 'Nothing Personal', artists: ['atl'], cover: cover('nothing-personal'), year: 2009 },
}

export const tracks = {
  // Twenty One Pilots — Breach
  drum: { title: 'Drumshow', artists: ['top'], albumId: 'breach', album: 'Breach', cover: cover('breach'), plays: 47 },
  city: { title: 'City Walls', artists: ['top'], albumId: 'breach', album: 'Breach', cover: cover('breach'), plays: 32 },
  rawf: { title: 'Rawfear', artists: ['top'], albumId: 'breach', album: 'Breach', cover: cover('breach'), plays: 28 },
  garb: { title: 'Garbage', artists: ['top'], albumId: 'breach', album: 'Breach', cover: cover('breach'), plays: 19 },

  // Twenty One Pilots — Clancy
  over: { title: 'Overcompensate', artists: ['top'], albumId: 'clancy', album: 'Clancy', cover: cover('clancy'), plays: 18 },
  next: { title: 'Next Semester', artists: ['top'], albumId: 'clancy', album: 'Clancy', cover: cover('clancy'), plays: 15 },
  back: { title: 'Backslide', artists: ['top'], albumId: 'clancy', album: 'Clancy', cover: cover('clancy'), plays: 11 },

  // Twenty One Pilots — Trench
  jump: { title: 'Jumpsuit', artists: ['top'], albumId: 'trench', album: 'Trench', cover: cover('trench'), plays: 24 },
  chlo: { title: 'Chlorine', artists: ['top'], albumId: 'trench', album: 'Trench', cover: cover('trench'), plays: 29 },
  levi: { title: 'Levitate', artists: ['top'], albumId: 'trench', album: 'Trench', cover: cover('trench'), plays: 19 },

  // Twenty One Pilots — Vessel
  migr: { title: 'Migraine', artists: ['top'], albumId: 'vessel', album: 'Vessel', cover: cover('vessel'), plays: 31 },
  carr: { title: 'Car Radio', artists: ['top'], albumId: 'vessel', album: 'Vessel', cover: cover('vessel'), plays: 27 },
  hold: { title: 'Holding on to You', artists: ['top'], albumId: 'vessel', album: 'Vessel', cover: cover('vessel'), plays: 20 },

  // Pierce the Veil — Selfish Machines
  bull: { title: 'Bulletproof Love', artists: ['ptv'], albumId: 'selfish', album: 'Selfish Machines', cover: cover('selfish'), plays: 22 },
  cara: { title: 'Caraphernelia', artists: ['ptv'], albumId: 'selfish', album: 'Selfish Machines', cover: cover('selfish'), plays: 19 },
  besi: { title: 'Besitos', artists: ['ptv'], albumId: 'selfish', album: 'Selfish Machines', cover: cover('selfish'), plays: 14 },

  // Pierce the Veil — Collide with the Sky
  king: { title: 'King for a Day', artists: ['ptv'], albumId: 'collide', album: 'Collide with the Sky', cover: cover('collide'), plays: 25 },
  bulls: { title: 'Bulls in the Bronx', artists: ['ptv'], albumId: 'collide', album: 'Collide with the Sky', cover: cover('collide'), plays: 17 },
  hell: { title: 'Hell Above', artists: ['ptv'], albumId: 'collide', album: 'Collide with the Sky', cover: cover('collide'), plays: 13 },

  // Yorushika — Sunny
  sunny: { title: 'Sunny', artists: ['yoru'], albumId: 'sunny', album: 'Sunny', cover: cover('sunny'), plays: 15 },
  haru: { title: 'Haru (Acoustic)', artists: ['yoru'], albumId: 'sunny', album: 'Sunny', cover: cover('sunny'), plays: 11 },
  sett: { title: 'Setting Sun', artists: ['yoru'], albumId: 'sunny', album: 'Sunny', cover: cover('sunny'), plays: 9 },

  // Yorushika — Second Person
  devil: { title: 'Devilishness', artists: ['yoru'], albumId: 'second', album: 'Second Person', cover: cover('second'), plays: 12 },
  alge: { title: 'Algernon', artists: ['yoru'], albumId: 'second', album: 'Second Person', cover: cover('second'), plays: 16 },
  f451: { title: '451', artists: ['yoru'], albumId: 'second', album: 'Second Person', cover: cover('second'), plays: 10 },

  // San-Z & HOYO-Mix — BITE! - Single
  bite: { title: 'BITE!', artists: ['sanz', 'hoyo'], albumId: 'bite-single', album: 'BITE! - Single', cover: cover('bite'), plays: 26 },
  bitei: { title: 'BITE! (Instrumental)', artists: ['sanz', 'hoyo'], albumId: 'bite-single', album: 'BITE! - Single', cover: cover('bite'), plays: 12 },

  // San-Z — Sixth Street Beats
  rand: { title: 'Random Play', artists: ['sanz'], albumId: 'sixth-street', album: 'Sixth Street Beats', cover: cover('new-eridu'), plays: 15 },
  daily: { title: '60% Daily', artists: ['sanz'], albumId: 'sixth-street', album: 'Sixth Street Beats', cover: cover('new-eridu'), plays: 11 },
  shark: { title: 'Shark Frenzy', artists: ['sanz', 'hoyo'], albumId: 'new-eridu', album: 'New Eridu Soundscape', cover: cover('new-eridu'), plays: 18 },

  // HOYO-Mix — New Eridu Soundscape
  alive: { title: 'Come Alive', artists: ['hoyo'], albumId: 'new-eridu', album: 'New Eridu Soundscape', cover: cover('new-eridu'), plays: 21 },
  pink: { title: 'PinKing', artists: ['hoyo'], albumId: 'new-eridu', album: 'New Eridu Soundscape', cover: cover('new-eridu'), plays: 16 },

  // UNDEAD CORPORATION — Flash Back & O.D.
  sad: { title: 'Sad Dream', artists: ['udc'], albumId: 'flash-back', album: 'Flash Back', cover: cover('sad'), plays: 9 },
  free: { title: 'Everything Will Freeze', artists: ['udc'], albumId: 'flash-back', album: 'Flash Back', cover: cover('sad'), plays: 7 },
  scar: { title: 'Scarlet', artists: ['udc'], albumId: 'od', album: 'O.D.', cover: cover('od'), plays: 6 },

  // All Time Low — Umbrella & Nothing Personal
  umb: { title: 'Umbrella', artists: ['atl'], albumId: 'umbrella', album: 'Umbrella', cover: cover('umb'), plays: 7 },
  dear: { title: 'Dear Maria, Count Me In', artists: ['atl'], albumId: 'nothing-personal', album: 'Nothing Personal', cover: cover('nothing-personal'), plays: 14 },
  weig: { title: 'Weightless', artists: ['atl'], albumId: 'nothing-personal', album: 'Nothing Personal', cover: cover('nothing-personal'), plays: 11 },
}

export const latest = [
  ['drum', 'Now playing'], ['migr', '22m ago'], ['bite', '45m ago'], ['bull', '1h ago'],
  ['over', '2h ago'], ['sunny', '2h ago'], ['sad', '3h ago'], ['umb', '3h ago'],
]
export const topTracks = [['drum', 12], ['migr', 8], ['bite', 7], ['bull', 6], ['devil', 5]]
export const topArtists = [['top', 30], ['ptv', 22], ['hoyo', 19], ['yoru', 14], ['sanz', 11]]

export const artistLine = (item) => item.artists.map((id) => artists[id].name).join(' & ')

export const albumTotalPlays = (albumId) =>
  Object.values(tracks).reduce((sum, t) => (t.albumId === albumId ? sum + t.plays : sum), 0)

export const tracksInAlbum = (albumId) =>
  Object.entries(tracks).filter(([, t]) => t.albumId === albumId)

export const sameAlbum = (id) =>
  Object.entries(tracks).filter(([key, t]) => key !== id && t.albumId === tracks[id].albumId)

export const tracksByArtist = (artistId) =>
  Object.entries(tracks)
    .filter(([, track]) => track.artists.includes(artistId))
    .sort((a, b) => b[1].plays - a[1].plays)

export const albumsByArtist = (artistId) =>
  Object.entries(albums)
    .filter(([, album]) => album.artists.includes(artistId))
    .sort((a, b) => b[1].year - a[1].year)

export function albumsBy(id) {
  const mine = tracks[id] || albums[id]
  if (!mine) return []
  const exclude = tracks[id] ? mine.albumId : id
  return Object.entries(albums)
    .filter(([key, a]) => key !== exclude && a.artists.some((artistId) => mine.artists.includes(artistId)))
    .map(([key, a]) => ({ id: key, ...a }))
}
