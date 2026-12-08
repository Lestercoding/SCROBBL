import { useState } from 'react'
import Card from '../components/Card'
import CoverArt from '../components/CoverArt'
import Modal from '../components/Modal'
import Tabs from '../components/Tabs'
import Toggle from '../components/Toggle'
import { defaultThemeColors, extraPlatforms, platforms, profile } from '../data/app'

const validators = {
  username: (v) => (/^[a-z0-9._]{3,20}$/i.test(v) ? '' : 'Use 3–20 letters, numbers, dots or underscores.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address, like name@example.com.'),
}
const accountFields = [['username', 'Username'], ['email', 'Email']]
const filters = [
  ['ambient', 'Filter ambient & sleep audio', 'Keeps white noise from skewing your music stats.'],
  ['group', 'Group track variations', 'Groups live, acoustic and remastered versions under the main track.'],
]
const heading = 'mb-3 mt-8 text-sm font-bold'
const pill = 'rounded-full px-5 py-2 text-xs font-bold'
const hexPattern = /^#[0-9A-F]{6}$/i

export default function SettingsPage({ theme, setTheme, themeTools, connected, setConnected, go }) {
  const tools = themeTools || {}
  const colors = tools.colors || defaultThemeColors
  const colorKeys = tools.keys || Object.keys(defaultThemeColors)
  const defaults = tools.defaults || defaultThemeColors
  const applyColor = tools.setColor || (() => false)
  const resetColors = tools.resetColors || (() => {})

  const [values, setValues] = useState({ username: profile.username, email: profile.email })
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [rules, setRules] = useState({ ambient: true, group: true })

  const [more, setMore] = useState(false)
  const [ask, setAsk] = useState(null)
  const [confirmOff, setConfirmOff] = useState(null)

  const [threshold, setThreshold] = useState(30)
  const [selectedColor, setSelectedColor] = useState(colorKeys[0] || 'accent')
  const [hex, setHex] = useState(colors[colorKeys[0] || 'accent'] || '#00D2FF')
  const hexValid = hexPattern.test(hex)

  const startEdit = (key) => {
    setEditing(key)
    setDraft(values[key])
    setError('')
  }
  const save = (event) => {
    event.preventDefault()
    const value = draft.trim()
    const problem = validators[editing](value)
    if (problem) return setError(problem)
    setValues({ ...values, [editing]: value })
    setEditing(null)
  }

  const selectColor = (key) => {
    setSelectedColor(key)
    setHex(colors[key] || defaults[key] || '#FFFFFF')
  }
  const updateHex = (event) => {
    let value = event.target.value.toUpperCase()
    if (value && !value.startsWith('#')) value = `#${value}`
    setHex(value)
    if (hexPattern.test(value)) applyColor(selectedColor, value)
  }
  const pickColor = (event) => {
    const value = event.target.value.toUpperCase()
    setHex(value)
    applyColor(selectedColor, value)
  }
  const resetAllColors = () => {
    resetColors()
    setHex(defaults[selectedColor] || defaultThemeColors[selectedColor] || '#FFFFFF')
  }

  const rows = more ? [...platforms, ...extraPlatforms] : platforms
  const action = (platform) => {
    if (connected[platform.id]) setConfirmOff(platform)
    else setAsk(platform)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>

      <h2 className={heading}>Account</h2>
      <Card>
        {accountFields.map(([key, name], i) => (
          <div key={key} className={`p-4 ${i ? 'border-t border-line' : ''}`}>
            {editing === key ? (
              <form onSubmit={save}>
                <label htmlFor={key} className="mb-2 block text-sm font-bold">{name}</label>
                <div className="flex flex-wrap gap-2">
                  <input
                    id={key}
                    autoFocus
                    value={draft}
                    onChange={(event) => { setDraft(event.target.value); setError('') }}
                    className="min-w-0 flex-1 rounded-xl border border-line bg-bg px-4 py-2 text-sm outline-none focus:border-accent"
                  />
                  <button className={`${pill} bg-accent text-black`}>Save changes</button>
                  <button type="button" onClick={() => setEditing(null)} className={`${pill} bg-line`}>Cancel</button>
                </div>
                {error && <p role="alert" className="mt-2 text-sm text-pink">{error}</p>}
              </form>
            ) : (
              <div className="flex items-center gap-3">
                <span className="min-w-0 flex-1">
                  <b className="block text-sm">{name}</b>
                  <span className="block truncate text-xs text-muted">{values[key]}</span>
                </span>
                <button type="button" onClick={() => startEdit(key)} className={`${pill} bg-line`}>Edit</button>
              </div>
            )}
          </div>
        ))}
      </Card>

      <h2 className={heading}>Connected platforms</h2>
      <Card className="overflow-hidden">
        {rows.map((platform, i) => {
          const on = !!connected[platform.id]
          return (
            <div key={platform.id} className={`flex items-center gap-3 p-4 ${i ? 'border-t border-line' : ''}`}>
              <CoverArt src={platform.logo} name={platform.name} size={32} radius="rounded-lg" />
              <span className="min-w-0 flex-1">
                <b className="block text-sm">{platform.name}</b>
                <span className="block truncate text-xs text-muted">
                  {on ? `Connected as ${platform.user}` : 'Not connected'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => action(platform)}
                className={`${pill} ${on ? 'border border-line text-muted hover:border-pink hover:text-pink' : 'bg-line'}`}
              >
                {on ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          )
        })}
        <button type="button" onClick={() => setMore(!more)} className="w-full border-t border-line py-4 text-sm font-bold">
          {more ? 'Less −' : 'More +'}
        </button>
      </Card>

      <h2 className={heading}>Filter rules</h2>
      <Card>
        {filters.map(([key, title, description], i) => (
          <div key={key} className={`flex items-center gap-4 p-4 ${i ? 'border-t border-line' : ''}`}>
            <span className="flex-1">
              <b className="block text-sm">{title}</b>
              <span className="text-xs text-muted">{description}</span>
            </span>
            <Toggle checked={rules[key]} label={title} onChange={(on) => setRules({ ...rules, [key]: on })} />
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-4 border-t border-line p-4">
          <span className="min-w-[200px] flex-1">
            <b className="block text-sm">Scrobble threshold</b>
            <span className="text-xs text-muted">Minimum listen duration required to count a track play.</span>
          </span>
          <span className="flex items-center gap-2 text-xs text-muted">
            10%
            <input
              type="range"
              aria-label="Scrobble threshold"
              min="10"
              max="100"
              step="1"
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
              className="w-40 accent-accent"
            />
            100%
          </span>
          <b className="w-8 text-right text-xs text-accent">{threshold}%</b>
        </div>
      </Card>

      <h2 className={heading}>Theme editor</h2>
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5 mb-5">
          <span>
            <b className="block text-sm">Appearance</b>
            <span className="text-xs text-muted">Switch between dark and light mode.</span>
          </span>
          <Tabs label="Theme" options={['dark', 'light']} value={theme} onChange={setTheme} />
        </div>

        <b className="block text-sm">Custom color</b>
        <span className="text-xs text-muted">Select a color, then edit its hex code. Changes apply across the whole app.</span>

        <div className="mt-4 flex flex-wrap gap-3">
          {colorKeys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectColor(key)}
              aria-label={`Edit ${key} color`}
              aria-pressed={selectedColor === key}
              className={`w-[72px] overflow-hidden rounded-lg border-2 ${selectedColor === key ? 'border-fg' : 'border-transparent'}`}
            >
              <i className="block h-6" style={{ background: colors[key] }} />
              <b className="block bg-line py-2 text-[10px]">{colors[key]}</b>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <label htmlFor="hex" className="text-xs font-bold uppercase text-muted">Hex code</label>
          <input
            type="color"
            aria-label="Pick color"
            value={(hexValid ? hex : colors[selectedColor] || '#FFFFFF').toLowerCase()}
            onChange={pickColor}
            className="h-10 w-10 shrink-0 cursor-pointer rounded-xl border border-line bg-bg p-1"
          />
          <input
            id="hex"
            value={hex}
            maxLength={7}
            onChange={updateHex}
            aria-invalid={!hexValid}
            className="w-32 rounded-xl border border-line bg-bg px-3 py-2 text-sm font-bold outline-none focus:border-accent"
          />
          {!hexValid && <span role="alert" className="text-xs text-muted">Enter a 6-digit hex code, like #FF2A85.</span>}
          <button type="button" onClick={resetAllColors} className="ml-auto text-xs font-bold text-muted hover:text-fg">
            Reset colors
          </button>
        </div>
      </Card>

      <Card className="mt-8 flex items-center gap-3 p-4">
        <span className="flex-1">
          <b className="block text-sm">Log out</b>
          <span className="text-xs text-muted">Sign out of Scrobbl on this device.</span>
        </span>
        <button
          type="button"
          onClick={() => { resetColors(); go('login') }}
          className={`${pill} border border-line hover:border-pink hover:text-pink`}
        >
          Log out
        </button>
      </Card>

      {confirmOff && (
        <Modal title={`Disconnect ${confirmOff.name}?`} onClose={() => setConfirmOff(null)}>
          <p className="text-sm text-muted">
            Scrobbl will stop syncing your listening history from {confirmOff.name}. You can reconnect anytime.
          </p>
          <button
            type="button"
            onClick={() => {
              setConnected({ ...connected, [confirmOff.id]: false })
              setConfirmOff(null)
            }}
            className="mt-5 w-full rounded-full bg-pink px-5 py-3 text-xs font-bold uppercase text-white"
          >
            Disconnect
          </button>
          <button type="button" onClick={() => setConfirmOff(null)} className="mt-3 w-full text-xs text-muted hover:text-fg">
            Cancel
          </button>
        </Modal>
      )}

      {ask && (
        <Modal title={`Connect with ${ask.name}`} onClose={() => setAsk(null)}>
          <p className="text-sm text-muted">Connect your {ask.name} account to sync your listening history.</p>
          <button
            type="button"
            onClick={() => {
              setConnected({ ...connected, [ask.id]: true })
              setAsk(null)
            }}
            className="mt-5 w-full rounded-full bg-fg px-5 py-3 text-xs font-bold uppercase text-bg"
          >
            Connect with {ask.name}
          </button>
          <button type="button" onClick={() => setAsk(null)} className="mt-3 w-full text-xs text-muted hover:text-fg">
            Cancel
          </button>
        </Modal>
      )}
    </div>
  )
}
