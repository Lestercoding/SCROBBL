import { useState } from 'react'
import useHashRoute from './hooks/useHashRoute'
import useTheme from './hooks/useTheme'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AuthPage from './pages/AuthPage'
import ArtistPage from './pages/ArtistPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import SettingsPage from './pages/SettingsPage'
import TrackPage from './pages/TrackPage'
import { extraPlatforms, platforms } from './data/app'

export default function App() {
  const { page, id, go } = useHashRoute()
  const [theme, setTheme, themeTools] = useTheme()
  // Lifted state: Settings changes it, the Footer reads it.
  const [connected, setConnected] = useState({ sp: true, ap: true })

  if (page === 'login' || page === 'signup') return <AuthPage key={page} mode={page} go={go} />

  const live = [...platforms, ...extraPlatforms].find((p) => connected[p.id])
  let content = <DashboardPage go={go} />
  if (page === 'profile') content = <ProfilePage go={go} />
  if (page === 'music' || page === 'album') content = <TrackPage key={`${page}/${id || ''}`} id={id} kind={page} go={go} />
  if (page === 'artist') content = <ArtistPage key={`artist/${id || ''}`} id={id} go={go} />
  if (page === 'settings') {
    content = (
      <SettingsPage
        theme={theme}
        setTheme={setTheme}
        themeTools={themeTools}
        connected={connected}
        setConnected={setConnected}
        go={go}
      />
    )
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Navbar page={page} go={go} />
      <main className="mx-auto max-w-6xl px-5 py-6 md:px-8">
        {content}
        <Footer liveName={live?.name} />
      </main>
    </div>
  )
}
