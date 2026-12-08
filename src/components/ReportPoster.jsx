import { useEffect } from 'react'

// The poster is drawn on a canvas at share-card size. The same drawing is used
// for the on-screen preview and the saved PNG, so those two can never drift.
const W = 1080
const H = 1920

const BASE = {
  fg: '#ffffff',
  muted: '#8c8c8c',
  line: 'rgba(255,255,255,0.1)',
  card: 'rgba(20,20,20,0.88)',
  accent: '#00d2ff',
  pink: '#ff2a85',
  green: '#00f59b',
  purple: '#9d4edd',
}

const VAR_KEYS = {
  'var(--accent)': 'accent',
  'var(--pink)': 'pink',
  'var(--green)': 'green',
  'var(--purple)': 'purple',
}

const font = (size, weight = 700) => `${weight} ${size}px Inter, "Segoe UI", sans-serif`

function withAlpha(color, alpha) {
  if (typeof color === 'string' && color.startsWith('#')) {
    const raw = color.length === 4 ? color.slice(1).split('').map((value) => value + value).join('') : color.slice(1)
    const number = Number.parseInt(raw, 16)
    if (!Number.isNaN(number)) {
      return `rgba(${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}, ${alpha})`
    }
  }
  return color || 'transparent'
}

function colorOf(value, colors) {
  const key = VAR_KEYS[value]
  return key ? colors[key] : value || colors.muted
}

function palette() {
  const styles = getComputedStyle(document.documentElement)
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback
  return {
    ...BASE,
    accent: read('--accent', BASE.accent),
    pink: read('--pink', BASE.pink),
    green: read('--green', BASE.green),
    purple: read('--purple', BASE.purple),
  }
}

function roundedPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + width, y, x + width, y + height, r)
  ctx.arcTo(x + width, y + height, x, y + height, r)
  ctx.arcTo(x, y + height, x, y, r)
  ctx.arcTo(x, y, x + width, y, r)
  ctx.closePath()
}

function card(ctx, colors, x, y, width, height, radius = 40) {
  roundedPath(ctx, x, y, width, height, radius)
  ctx.fillStyle = colors.card
  ctx.fill()
  ctx.strokeStyle = colors.line
  ctx.lineWidth = 1
  ctx.stroke()
}

function roundedImage(ctx, image, x, y, width, height, radius, border) {
  roundedPath(ctx, x, y, width, height, radius)
  ctx.save()
  ctx.clip()
  if (image) {
    ctx.drawImage(image, x, y, width, height)
  } else {
    ctx.fillStyle = '#262626'
    ctx.fillRect(x, y, width, height)
  }
  ctx.restore()

  if (border) {
    roundedPath(ctx, x, y, width, height, radius)
    ctx.strokeStyle = border
    ctx.lineWidth = 1
    ctx.stroke()
  }
}

function circleImage(ctx, image, name, x, y, size) {
  ctx.save()
  ctx.beginPath()
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2)
  ctx.clip()
  if (image) {
    ctx.drawImage(image, x, y, size, size)
  } else {
    ctx.fillStyle = '#262626'
    ctx.fillRect(x, y, size, size)
    ctx.fillStyle = BASE.muted
    ctx.font = font(28, 700)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(name.slice(0, 2).toUpperCase(), x + size / 2, y + size / 2)
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
  }
  ctx.restore()

  ctx.beginPath()
  ctx.arc(x + size / 2, y + size / 2, size / 2 - 1, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'
  ctx.lineWidth = 2
  ctx.stroke()
}

function fitFont(ctx, text, maxWidth, startSize, weight = 700, minSize = 16) {
  let size = startSize
  while (size > minSize) {
    ctx.font = font(size, weight)
    if (ctx.measureText(text).width <= maxWidth) return size
    size -= 2
  }
  ctx.font = font(minSize, weight)
  return minSize
}

function background(ctx, colors) {
  ctx.fillStyle = '#050505'
  ctx.fillRect(0, 0, W, H)

  const glow = (x, y, radius, color) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, color)
    gradient.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, W, H)
  }

  glow(0, H * 0.56, 760, withAlpha(colors.accent, 0.18))
  glow(W * 0.7, H * 0.18, 620, withAlpha(colors.pink, 0.14))
  glow(W * 0.85, H * 0.62, 560, withAlpha(colors.purple, 0.16))
}

function drawTopTracks(ctx, colors, report, images) {
  card(ctx, colors, 80, 1019, 459, 670)

  ctx.fillStyle = colors.fg
  ctx.font = font(28, 700)
  ctx.fillText('TOP TRACKS', 138, 1047)

  report.topTracks.forEach((track, index) => {
    const y = 1111 + index * 140
    ctx.fillStyle = index === 0 ? colors.fg : '#777777'
    ctx.font = font(44, 700)
    ctx.fillText(String(index + 1), 117, y + 20)

    roundedImage(ctx, images[track.cover], 160, y, 88, 88, 6)

    const titleSize = fitFont(ctx, track.title, 250, 40, 700, 22)
    ctx.fillStyle = colors.fg
    ctx.font = font(titleSize, 700)
    ctx.fillText(track.title, 269, y + 6)

    const artistSize = fitFont(ctx, track.artist, 250, 26, 500, 16)
    ctx.fillStyle = colors.muted
    ctx.font = font(artistSize, 500)
    ctx.fillText(track.artist, 269, y + 52)
  })
}

function drawVibes(ctx, colors, report) {
  card(ctx, colors, 559, 1019, 441, 274)

  ctx.fillStyle = colors.fg
  ctx.font = font(28, 700)
  ctx.fillText('VIBES', 621, 1047)

  const centerX = 674
  const centerY = 1183
  const radius = 66
  let start = -Math.PI / 2

  report.genres.forEach((genre) => {
    const sweep = (genre.pct / 100) * Math.PI * 2
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, start, start + Math.max(0, sweep - 0.02))
    ctx.strokeStyle = colorOf(genre.color, colors)
    ctx.lineWidth = 32
    ctx.stroke()
    start += sweep
  })

  ctx.textAlign = 'center'
  ctx.fillStyle = colors.fg
  ctx.font = font(40, 700)
  ctx.fillText(String(report.count), centerX, centerY - 24)
  ctx.fillStyle = colors.muted
  ctx.font = font(22, 500)
  ctx.fillText('Songs', centerX, centerY + 20)
  ctx.textAlign = 'left'

  report.genres.forEach((genre, index) => {
    const y = 1100 + index * 45
    ctx.beginPath()
    ctx.arc(794, y + 13, 8, 0, Math.PI * 2)
    ctx.fillStyle = colorOf(genre.color, colors)
    ctx.fill()

    const nameSize = fitFont(ctx, genre.name, 104, 20, 700, 16)
    ctx.fillStyle = colors.fg
    ctx.font = font(nameSize, 700)
    ctx.fillText(genre.name, 811, y)

    ctx.textAlign = 'right'
    ctx.fillStyle = colors.muted
    ctx.font = font(20, 500)
    ctx.fillText(`${genre.pct}%`, 973, y)
    ctx.textAlign = 'left'
  })
}

function drawTopAlbum(ctx, colors, report, images) {
  const album = report.topAlbum
  card(ctx, colors, 559, 1310, 441, 379)

  ctx.save()
  ctx.translate(619, 1500)
  ctx.rotate(-Math.PI / 2)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = colors.fg
  ctx.font = font(42, 700)
  ctx.fillText('TOP ALBUM', 0, 0)
  ctx.restore()

  roundedImage(ctx, images[album.cover], 700, 1343, 257, 257, 8, '#333333')

  ctx.textAlign = 'center'
  const titleSize = fitFont(ctx, album.title, 250, 32, 700, 20)
  ctx.fillStyle = colors.fg
  ctx.font = font(titleSize, 700)
  ctx.fillText(album.title, 828, 1604)

  const artistSize = fitFont(ctx, album.artist, 250, 26, 500, 16)
  ctx.fillStyle = colors.muted
  ctx.font = font(artistSize, 500)
  ctx.fillText(album.artist, 828, 1642)
  ctx.textAlign = 'left'
}

function drawFooter(ctx, colors, report) {
  card(ctx, colors, 80, 1720, 459, 102, 51)

  ctx.beginPath()
  ctx.arc(131.5, 1770.5, 23.5, 0, Math.PI * 2)
  ctx.fillStyle = '#262626'
  ctx.fill()

  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = colors.accent
  ctx.font = font(26, 700)
  ctx.fillText('↗', 131.5, 1772)
  ctx.restore()

  ctx.save()
  ctx.textBaseline = 'middle'
  const link = `scrobbl.app/@${report.username}`
  const linkSize = fitFont(ctx, link, 330, 26, 700, 16)
  ctx.fillStyle = colors.fg
  ctx.font = font(linkSize, 700)
  ctx.fillText(link, 186, 1771)
  ctx.restore()

  const bars = [8, 4, 8, 20, 5, 10, 26, 5, 8, 14, 6, 12]
  let x = 759
  ctx.fillStyle = colors.muted
  bars.forEach((width) => {
    ctx.fillRect(x, 1722, width, 57)
    x += width + 4
  })

  ctx.font = font(20, 500)
  ctx.fillText(report.code, 759, 1790)
}

function paint(canvas, report, images, colors) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, W, H)
  ctx.textBaseline = 'top'

  background(ctx, colors)

  ctx.fillStyle = colors.fg
  ctx.font = font(44, 800)
  ctx.fillText('SCROBBL.', 80, 118)

  ctx.font = font(140, 800)
  ctx.fillText(report.timeframe.toUpperCase(), 80, 190)
  ctx.fillText('REPORT.', 80, 316)

  ctx.textAlign = 'right'
  ctx.font = font(48, 700)
  ctx.fillText(report.date[0], 1008, 218)
  if (report.date[1]) ctx.fillText(report.date[1], 1008, 275)
  ctx.textAlign = 'left'

  circleImage(ctx, images[report.avatar], report.username, 80, 520, 120)

  const nameSize = fitFont(ctx, report.username, 520, 48, 800)
  ctx.fillStyle = colors.fg
  ctx.font = font(nameSize, 800)
  ctx.fillText(report.username, 241, 526)

  const badge = report.badge.toUpperCase()
  const badgeSize = fitFont(ctx, badge, 440, 20, 700, 16)
  ctx.font = font(badgeSize, 700)
  const badgeWidth = Math.min(480, ctx.measureText(badge).width + 40)
  roundedPath(ctx, 241, 600, badgeWidth, 40, 20)
  ctx.strokeStyle = colors.green
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.fillStyle = colors.green
  ctx.fillText(badge, 261, 609)

  ctx.fillStyle = colors.muted
  ctx.font = font(40, 700)
  ctx.fillText('MINUTES PLAYED', 80, 767)

  const minutes = report.minutes.toLocaleString()
  const minuteSize = fitFont(ctx, minutes, 900, 154, 800)
  ctx.fillStyle = colors.accent
  ctx.font = font(minuteSize, 800)
  ctx.fillText(minutes, 80, 828)

  drawTopTracks(ctx, colors, report, images)
  drawVibes(ctx, colors, report)
  drawTopAlbum(ctx, colors, report, images)
  drawFooter(ctx, colors, report)
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null)
      return
    }
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })
}

export default function ReportPoster({ report, scale, canvasRef, onReady }) {
  useEffect(() => {
    let cancelled = false
    onReady(false)

    const sources = [report.avatar, ...report.topTracks.map((track) => track.cover), report.topAlbum.cover].filter(Boolean)
    const uniqueSources = [...new Set(sources)]

    Promise.all([document.fonts?.ready ?? Promise.resolve(), ...uniqueSources.map(loadImage)]).then(([, ...loaded]) => {
      if (cancelled || !canvasRef.current) return
      const images = {}
      uniqueSources.forEach((src, index) => {
        images[src] = loaded[index]
      })
      paint(canvasRef.current, report, images, palette())
      onReady(true)
    })

    return () => {
      cancelled = true
    }
  }, [report, canvasRef, onReady])

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      role="img"
      aria-label={`${report.timeframe} scrobble report`}
      className="block h-full w-full"
    />
  )
}
