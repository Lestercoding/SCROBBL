import { useEffect, useState } from 'react'
import { defaultThemeColors } from '../data/app'

// Theme keeps the existing dark/light switch and also lets Settings recolor the
// four accent CSS variables. Both choices survive a reload.
const COLOR_KEYS = ['accent', 'pink', 'green', 'purple']
const COLORS_KEY = 'scrobbl-colors'
const isHex = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)

const loadColors = () => {
  const colors = { ...defaultThemeColors }
  try {
    const saved = JSON.parse(localStorage.getItem(COLORS_KEY) || '{}')
    for (const key of COLOR_KEYS) if (isHex(saved[key])) colors[key] = saved[key]
  } catch {
    /* storage unavailable or invalid JSON */
  }
  return colors
}

export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('scrobbl-theme') || 'dark' } catch { return 'dark' }
  })
  const [colors, setColors] = useState(loadColors)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('scrobbl-theme', theme) } catch { /* storage unavailable */ }
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    for (const key of COLOR_KEYS) root.style.setProperty(`--${key}`, colors[key])
    try { localStorage.setItem(COLORS_KEY, JSON.stringify(colors)) } catch { /* storage unavailable */ }
  }, [colors])

  // Returns whether the value was applied so Settings can show a hex error.
  const setColor = (key, value) => {
    if (!COLOR_KEYS.includes(key) || !isHex(value)) return false
    setColors((current) => ({ ...current, [key]: value.toUpperCase() }))
    return true
  }

  const resetColors = () => setColors({ ...defaultThemeColors })

  return [theme, setTheme, { colors, setColor, resetColors, keys: COLOR_KEYS, defaults: defaultThemeColors }]
}
