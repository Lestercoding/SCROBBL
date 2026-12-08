import { cover, img } from './images'

export const navTabs = [['dash', 'Dashboard'], ['profile', 'Profile'], ['settings', 'Settings']]

export const platforms = [
  { id: 'sp', name: 'Spotify', user: 'yuzupepper', logo: img('logos/spotify.png') },
  { id: 'ap', name: 'Apple Music', user: 'yzppr', logo: img('logos/apple-music.png') },
  { id: 'yt', name: 'YouTube Music', user: 'yuzupepper', logo: img('logos/youtube-music.png') },
]

export const extraPlatforms = [
  { id: 'td', name: 'Tidal', user: 'yuzupepper' },
  { id: 'dz', name: 'Deezer', user: 'yuzupepper' },
]

export const genres = [
  { name: 'Alt Rock', pct: 40, color: 'var(--pink)' },
  { name: 'Emo', pct: 25, color: 'var(--accent)' },
  { name: 'Jpop', pct: 20, color: 'var(--green)' },
  { name: 'Metal', pct: 15, color: 'var(--purple)' },
]

export const eras = [
  ['2020s', 55],
  ['2010s', 30],
  ['2000s', 10],
  ['1990s', 4],
  ['1980s', 1],
]

export const loyaltyByTimeframe = { Day: 55, Week: 70, Month: 62, Year: 48 }

export const tasteWeeks = ['3 SEP', '10 SEP', '17 SEP', '24 SEP', '1 OCT', '8 OCT']

export const tasteGenres = [
  { name: 'Metal', color: 'var(--purple)', values: [12, 8, 10, 12, 14, 16] },
  { name: 'Jpop', color: 'var(--green)', values: [22, 12, 16, 20, 18, 14] },
  { name: 'Emo', color: 'var(--accent)', values: [22, 14, 24, 20, 28, 30] },
  { name: 'Alt Rock', color: 'var(--pink)', values: [38, 24, 36, 30, 46, 44] },
]

export const rhythmDays = ['Mon', 'Wed', 'Fri', 'Sun']

// Shared by the dashboard stats and the share poster so they always agree.
export const timeframeScale = { Day: 0.15, Week: 1, Month: 4.2, Year: 50 }

export const defaultThemeColors = {
  pink: '#FF2A85',
  green: '#00F59B',
  purple: '#9D4EDD',
  accent: '#00D2FF',
}

export const profile = {
  username: 'yuzupepper',
  email: 'yuzupepper@scrobbl.app',
  bio: 'Tracking alt rock, post-hardcore, J-pop, and game soundtracks.',
  avatar: img('avatar.jpg'),
  banner: img('banner.jpg'),
}

export const followers = ['Night Emissary', 'vesselkid', 'clancy_fan', 'bandito99', 'trenchrat', 'nico.wav', 'skeleton_clique', 'dema_dweller']

export const pins = [
  { albumId: 'trench', album: 'Trench', artist: 'Twenty One Pilots', cover: cover('trench') },
  { albumId: 'collide', album: 'Collide with the Sky', artist: 'Pierce the Veil', cover: cover('collide') },
  { albumId: 'bite-single', album: 'BITE! - Single', artist: 'San-Z & HOYO-Mix', cover: cover('bite') },
  { albumId: 'second', album: 'Second Person', artist: 'Yorushika', cover: cover('second') },
]

export const footerColumns = [
  ['Legal & data', 'Privacy Policy', 'Terms of Service', 'Manage My Data'],
  ['Community', 'Discord Server', 'Twitter / X', 'Help Center'],
  ['App', 'Download for iOS', 'Download for Android', 'Submit Feedback'],
]
