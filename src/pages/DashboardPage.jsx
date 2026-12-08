import { Fragment, useState } from 'react'
import Card from '../components/Card'
import CoverArt from '../components/CoverArt'
import Donut from '../components/Donut'
import ShareReport from '../components/ShareReport'
import StatCard from '../components/StatCard'
import Tabs from '../components/Tabs'
import TrackRow from '../components/TrackRow'
import { artists, latest, topArtists, topTracks, tracks } from '../data/music'
import { eras, genres, loyaltyByTimeframe, rhythmDays, tasteGenres, tasteWeeks, timeframeScale } from '../data/app'

const versions = [['Live Audio', 12], ['Studio Version', 8]]
const heading = 'mb-3 text-sm font-bold'

const chart = { width: 1000, height: 300, left: 34, right: 34, top: 18, bottom: 14 }

const smoothPath = (points) =>
  points
    .slice(1)
    .map((point, index) => {
      const previous = points[index]
      const middle = (previous[0] + point[0]) / 2
      return `C${middle} ${previous[1]} ${middle} ${point[1]} ${point[0]} ${point[1]}`
    })
    .join('')

function EraBreakdown() {
  return (
    <div className="space-y-3">
      {eras.map(([era, pct]) => (
        <div key={era} className="flex items-center gap-3 text-xs">
          <b className="w-10">{era}</b>
          <div className="h-2.5 flex-1 rounded-full bg-line">
            <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%`, opacity: 0.35 + pct / 90 }} />
          </div>
          <span className="w-8 text-right text-muted">{pct}%</span>
        </div>
      ))}
    </div>
  )
}

function DiscoveryLoyalty({ timeframe }) {
  const loyalist = loyaltyByTimeframe[timeframe] ?? 50
  const explorer = 100 - loyalist

  return (
    <div role="img" aria-label={`Listening split: ${explorer}% new artists and ${loyalist}% repeat listens`}>
      <div className="flex justify-between text-sm font-bold">
        <span>Explorer</span>
        <span>Loyalist</span>
      </div>
      <div className="relative mt-3 h-3 rounded-full bg-line">
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ width: `${loyalist}%`, background: 'linear-gradient(to right, var(--purple), var(--accent))' }}
        />
        <i
          className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-bg bg-white"
          style={{ left: `clamp(10px, ${loyalist}%, calc(100% - 10px))` }}
        />
      </div>
      <div className="mt-3 flex justify-between text-xs text-muted">
        <span>{explorer}% new artists</span>
        <span>{loyalist}% repeat listens</span>
      </div>
      <p className="mt-3 text-xs">
        You lean <b className="text-accent">{loyalist >= 50 ? 'Loyalist' : 'Explorer'}</b> this {timeframe.toLowerCase()}.
      </p>
    </div>
  )
}

function TasteEvolution() {
  const [selected, setSelected] = useState(tasteWeeks.length - 1)
  const count = tasteWeeks.length
  const plotWidth = chart.width - chart.left - chart.right
  const plotHeight = chart.height - chart.top - chart.bottom
  const x = (index) => chart.left + (index * plotWidth) / (count - 1)
  const bottom = chart.height - chart.bottom
  const totals = tasteWeeks.map((_, index) => tasteGenres.reduce((sum, genre) => sum + genre.values[index], 0))
  const scaleY = plotHeight / Math.max(...totals)

  const lower = tasteGenres.map((_, genreIndex) =>
    tasteWeeks.map(
      (_, weekIndex) =>
        bottom - scaleY * tasteGenres.slice(0, genreIndex).reduce((sum, genre) => sum + genre.values[weekIndex], 0),
    ),
  )
  const upper = tasteGenres.map((genre, genreIndex) =>
    tasteWeeks.map((_, weekIndex) => lower[genreIndex][weekIndex] - scaleY * genre.values[weekIndex]),
  )

  const totalsByGenre = tasteGenres.map((genre) => genre.values.reduce((sum, value) => sum + value, 0))
  const grandTotal = totalsByGenre.reduce((sum, value) => sum + value, 0)
  const mostListened = totalsByGenre.indexOf(Math.max(...totalsByGenre))
  const leaderAt = (weekIndex) =>
    tasteGenres.reduce((best, genre, genreIndex) => (genre.values[weekIndex] > tasteGenres[best].values[weekIndex] ? genreIndex : best), 0)
  const leader = leaderAt(selected)
  const share = (genre, weekIndex) => Math.round((genre.values[weekIndex] / totals[weekIndex]) * 100)
  const toPoints = (values) => values.map((value, index) => [x(index), value])
  const pick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = ((event.clientX - rect.left) / rect.width) * chart.width
    const index = Math.round((px - chart.left) / (plotWidth / (count - 1)))
    setSelected(Math.max(0, Math.min(count - 1, index)))
  }

  return (
    <Card className="p-4 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span
          className="rounded-full border px-3 py-1 text-[11px] font-bold uppercase"
          style={{ color: tasteGenres[mostListened].color, borderColor: tasteGenres[mostListened].color }}
        >
          Most listened: {tasteGenres[mostListened].name} · {Math.round((totalsByGenre[mostListened] / grandTotal) * 100)}%
        </span>
        <p className="text-sm text-muted" aria-live="polite">
          {tasteWeeks[selected]}: <b style={{ color: tasteGenres[leader].color }}>{tasteGenres[leader].name}</b> led with{' '}
          {share(tasteGenres[leader], selected)}%
        </p>
      </div>

      <div>
        <svg
          viewBox={`0 0 ${chart.width} ${chart.height}`}
          className="w-full cursor-crosshair"
          role="img"
          aria-label="Genre mix by week. Move the pointer or use the week buttons to inspect a week."
          onMouseMove={pick}
          onClick={pick}
        >
          <defs>
            {tasteGenres.map((genre, index) => (
              <linearGradient key={genre.name} id={`taste-fill-${index}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={genre.color} stopOpacity="0.55" />
                <stop offset="100%" stopColor={genre.color} stopOpacity="0.12" />
              </linearGradient>
            ))}
          </defs>

          {[0, 0.25, 0.5, 0.75].map((fraction) => (
            <line
              key={fraction}
              x1={chart.left}
              x2={chart.width - chart.right}
              y1={bottom - plotHeight * fraction}
              y2={bottom - plotHeight * fraction}
              stroke="var(--line)"
              strokeDasharray="3 6"
            />
          ))}

          {tasteGenres.map((genre, genreIndex) => {
            const top = toPoints(upper[genreIndex])
            const low = toPoints(lower[genreIndex]).reverse()
            const area = `M${top[0][0]} ${top[0][1]}${smoothPath(top)}L${low[0][0]} ${low[0][1]}${smoothPath(low)}Z`
            return (
              <g key={genre.name}>
                <path d={area} fill={`url(#taste-fill-${genreIndex})`} />
                <path d={`M${top[0][0]} ${top[0][1]}${smoothPath(top)}`} fill="none" stroke={genre.color} strokeWidth="2.5" />
              </g>
            )
          })}

          {tasteGenres.map((genre, genreIndex) => {
            const peak = genre.values.indexOf(Math.max(...genre.values))
            const centerX = Math.min(Math.max(x(peak), chart.left + 60), chart.width - chart.right - 60)
            const centerY = (upper[genreIndex][peak] + lower[genreIndex][peak]) / 2
            if (lower[genreIndex][peak] - upper[genreIndex][peak] < 24) return null
            return (
              <text
                key={genre.name}
                x={centerX}
                y={centerY + 4}
                textAnchor="middle"
                fill="var(--fg)"
                fontSize="13"
                fontWeight="700"
                pointerEvents="none"
              >
                {genre.name}
              </text>
            )
          })}

          <line x1={x(selected)} x2={x(selected)} y1={chart.top - 6} y2={bottom} stroke="var(--fg)" strokeOpacity="0.25" />
          <circle cx={x(selected)} cy={upper[leader][selected]} r="7" fill="var(--bg)" stroke={tasteGenres[leader].color} strokeWidth="4" />
        </svg>

        <div className="relative h-8">
          {tasteWeeks.map((week, index) => (
            <button
              key={week}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              style={{ left: `${(x(index) / chart.width) * 100}%` }}
              className={`absolute top-0 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-bold ${
                selected === index ? 'bg-line text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {week}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {tasteGenres.map((genre) => (
          <li key={genre.name} className="flex items-center gap-2">
            <i className="h-2.5 w-2.5 rounded-full" style={{ background: genre.color }} />
            <b>{genre.name}</b>
            <span className="text-muted">{share(genre, selected)}%</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function ListeningRhythm() {
  const hours = Array.from({ length: 24 }, (_, index) => index)

  return (
    <div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: 'auto 1fr' }}>
        {rhythmDays.map((day, row) => (
          <Fragment key={day}>
            <span className="self-center pr-3 text-xs font-bold text-muted">{day}</span>
            <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(24, minmax(0, 1fr))' }}>
              {hours.map((hour) => {
                let value =
                  Math.max(1 - Math.abs(hour - 8) / 3.2, 1 - Math.abs(hour - 18) / 3, 0.5 - Math.abs(hour - 13) / 2.5) *
                    (1 - row * 0.1) +
                  (((hour * 7 + row * 13) % 5) / 25 - 0.08)
                value = Math.max(0, Math.min(1, value))
                if (value < 0.12) value = 0
                return (
                  <i
                    key={hour}
                    title={`${day} ${hour}:00`}
                    className="aspect-square rounded-[3px]"
                    style={{
                      background: value
                        ? `color-mix(in srgb, var(--accent) ${Math.round(value * 100)}%, var(--line))`
                        : 'var(--line)',
                    }}
                  />
                )
              })}
            </div>
          </Fragment>
        ))}
      </div>
      <div className="mt-3 flex justify-between pl-8 text-[11px] text-muted">
        <span>12AM</span>
        <span>6AM</span>
        <span>12PM</span>
        <span>6PM</span>
        <span>11PM</span>
      </div>
    </div>
  )
}

export default function DashboardPage({ go }) {
  const [timeframe, setTimeframe] = useState('Week')
  const [mode, setMode] = useState('Detailed')
  const [showVersions, setShowVersions] = useState(true)
  const [showReport, setShowReport] = useState(false)
  const times = (value) => Math.max(1, Math.round(value * timeframeScale[timeframe]))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs label="Timeframe" options={Object.keys(timeframeScale)} value={timeframe} onChange={setTimeframe} />
        <div className="flex items-center gap-2">
          <Tabs label="View" options={['Quick', 'Detailed']} value={mode} onChange={setMode} />
          <button
            type="button"
            onClick={() => setShowReport(true)}
            className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-black transition-opacity hover:opacity-85"
          >
            ↗ Share report
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total tracks" value={times(140)} note={`+14% over last ${timeframe.toLowerCase()}`} noteClass="text-green" />
        <StatCard label="Hours listened" value={(18.5 * timeframeScale[timeframe]).toFixed(1)} note="Across all platforms" />
        <StatCard label="Top genre" value="Alternative" note="42% listening volume" noteClass="text-purple" />
      </div>

      {mode === 'Quick' ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <section>
            <h2 className={heading}>Top 5 tracks</h2>
            <Card className="p-2">
              {topTracks.map(([id, plays], i) => (
                <TrackRow key={id} rank={i + 1} active={i === 0} track={tracks[id]} right={`${times(plays)} plays`} onClick={() => go('music', id)} />
              ))}
            </Card>
          </section>
          <section>
            <h2 className={heading}>Top 5 artists</h2>
            <Card className="p-2">
              {topArtists.map(([id, plays], i) => (
                <div key={id} className="relative flex items-center gap-3 rounded-lg p-3 hover:bg-fg/5">
                  <button
                    type="button"
                    onClick={() => go('artist', id)}
                    aria-label={`Open ${artists[id].name}`}
                    className="absolute inset-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  />
                  <span className={`w-5 text-sm font-bold ${i === 0 ? 'text-accent' : ''}`}>{i + 1}</span>
                  <CoverArt src={artists[id].photo} name={artists[id].name} size={40} round />
                  <span className="min-w-0 flex-1">
                    <b className="block truncate text-sm">{artists[id].name}</b>
                    <span className="text-xs text-muted">{artists[id].genre}</span>
                  </span>
                  <span className="text-xs text-muted">{times(plays)} plays</span>
                </div>
              ))}
            </Card>
          </section>
        </div>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-2">
            <section>
              <h2 className={heading}>Latest scrobbles</h2>
              <Card className="overflow-hidden">
                {latest.map(([id, ago], i) => (
                  <div key={id} className={i ? 'border-t border-line' : ''}>
                    <TrackRow track={tracks[id]} active={i === 0} right={ago} onClick={() => go('music', id)} />
                    {i === 0 && (
                      <>
                        <button
                          type="button"
                          onClick={() => setShowVersions(!showVersions)}
                          aria-expanded={showVersions}
                          className="mb-2 ml-16 text-xs text-muted hover:text-fg"
                        >
                          {showVersions ? '▾' : '▸'} Versions
                        </button>
                        {showVersions && (
                          <ul className="mb-3 ml-16 space-y-2 border-l-2 border-line pl-3">
                            {versions.map(([name, plays]) => (
                              <li key={name} className="flex justify-between pr-4 text-xs">
                                <span className="rounded-full bg-line px-3 py-1 font-bold">{name}</span>
                                <span className="text-muted">{plays} plays</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </Card>
            </section>

            <div className="space-y-6">
              <section>
                <h2 className={heading}>Top genres</h2>
                <Card className="p-6">
                  <Donut data={genres} total={times(142)} label="artists" />
                </Card>
              </section>
              <section>
                <h2 className={heading}>Era breakdown</h2>
                <Card className="p-5">
                  <EraBreakdown />
                </Card>
              </section>
              <section>
                <h2 className={heading}>Discovery vs. loyalty</h2>
                <Card className="p-5">
                  <DiscoveryLoyalty timeframe={timeframe} />
                </Card>
              </section>
            </div>
          </div>

          <section className="mt-8">
            <h2 className={heading}>Taste evolution</h2>
            <TasteEvolution />
          </section>

          <section className="mt-8">
            <h2 className={heading}>Listening rhythm</h2>
            <Card className="p-5">
              <ListeningRhythm />
            </Card>
          </section>
        </>
      )}

      {showReport && <ShareReport timeframe={timeframe} onClose={() => setShowReport(false)} />}
    </div>
  )
}
