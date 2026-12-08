import { useEffect, useMemo, useRef, useState } from 'react'
import ReportPoster from './ReportPoster'
import { buildReport } from '../data/report'

const PLATFORMS = ['Instagram Stories', 'X / Twitter', 'TikTok', 'Facebook', 'WhatsApp', 'Snapchat']
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export default function ShareReport({ timeframe, onClose }) {
  const canvasRef = useRef(null)
  const runRef = useRef(0)
  const [scale, setScale] = useState(0.4)
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState('')
  const [pick, setPick] = useState(false)
  const [chosen, setChosen] = useState([])
  const [busy, setBusy] = useState(-1)
  const [done, setDone] = useState(false)
  const report = useMemo(() => buildReport(timeframe), [timeframe])
  const posterWidth = 1080 * scale

  useEffect(() => {
    const fit = () => {
      const width = (window.innerWidth - 32) / 1080
      const height = (window.innerHeight - 190) / 1920
      setScale(Math.max(0.2, Math.min(width, height)))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (pick) {
        if (busy < 0) setPick(false)
      } else {
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pick, busy, onClose])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`scrobbl.app/@${report.username}`)
      setStatus('Link copied')
    } catch {
      setStatus(`Could not copy automatically. The link is scrobbl.app/@${report.username}`)
    }
  }

  const saveImage = () => {
    if (!canvasRef.current) return
    setStatus('Preparing image…')
    try {
      const url = canvasRef.current.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = `scrobbl-${timeframe.toLowerCase()}-report.png`
      link.href = url
      document.body.appendChild(link)
      link.click()
      link.remove()
      setStatus('Image saved')
    } catch {
      setStatus('Could not save the image. Please try again.')
    }
  }

  const openShare = () => {
    setChosen([])
    setBusy(-1)
    setDone(false)
    setPick(true)
  }

  const closePicker = () => {
    runRef.current += 1
    setBusy(-1)
    setPick(false)
  }

  const post = async () => {
    if (!chosen.length) return
    const token = ++runRef.current
    setDone(false)

    for (let index = 0; index < chosen.length; index += 1) {
      if (runRef.current !== token) return
      setBusy(index)
      await wait(700)
      if (runRef.current !== token) return
    }

    setBusy(-1)
    setDone(true)
    const places = chosen.length > 1 ? `${chosen.slice(0, -1).join(', ')} & ${chosen.at(-1)}` : chosen[0]
    setStatus(`Report shared to ${places}`)
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${timeframe} report`}
    >
      <div className="flex min-h-full justify-center">
        <div className="m-auto w-fit shrink-0" style={{ width: posterWidth }} onClick={(event) => event.stopPropagation()}>
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] border border-line">
              <ReportPoster report={report} scale={scale} canvasRef={canvasRef} onReady={setReady} />
            </div>
            <button
              type="button"
              onClick={copyLink}
              title="Copy report link"
              aria-label="Copy report link"
              className="absolute rounded-full transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              style={{ left: 80 * scale, top: 1720 * scale, width: 459 * scale, height: 102 * scale }}
            />
          </div>

          <p role="status" className="mt-3 h-5 text-center text-sm text-muted">
            {status}
          </p>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={saveImage}
              disabled={!ready}
              className="rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-black disabled:opacity-40"
            >
              ↓ Save image
            </button>
            <button
              type="button"
              onClick={openShare}
              className="rounded-full border border-line bg-card px-4 py-2.5 text-sm font-bold hover:border-accent"
            >
              ↗ Share
            </button>
            <button type="button" onClick={onClose} className="col-span-2 rounded-full bg-fg px-6 py-2.5 text-sm font-bold text-bg">
              Close
            </button>
          </div>
        </div>
      </div>

      {pick && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          onClick={() => busy < 0 && closePicker()}
          role="dialog"
          aria-modal="true"
          aria-label="Share report"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-[380px] max-w-full rounded-2xl border border-line bg-card p-6"
          >
            {done ? (
              <div className="py-4 text-center">
                <b className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-accent text-xl text-black">✓</b>
                <h3 className="mb-1 text-lg font-bold">Shared!</h3>
                <p className="mb-6 text-xs text-muted">
                  Your {timeframe.toLowerCase()} report was posted to {chosen.length} platform{chosen.length > 1 ? 's' : ''}.
                </p>
                <button
                  type="button"
                  onClick={closePicker}
                  className="w-full rounded-full bg-fg py-3 text-xs font-bold uppercase text-bg"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <h3 className="mb-1 text-lg font-bold">Share to platforms</h3>
                <p className="mb-5 text-xs text-muted">Pick one or more places to post your {timeframe.toLowerCase()} report.</p>

                <div className="mb-6 grid grid-cols-2 gap-2">
                  {PLATFORMS.map((platform) => {
                    const on = chosen.includes(platform)
                    const current = busy >= 0 && chosen[busy] === platform
                    const sent = busy >= 0 && chosen.indexOf(platform) > -1 && chosen.indexOf(platform) < busy
                    return (
                      <button
                        key={platform}
                        type="button"
                        disabled={busy >= 0}
                        aria-pressed={on}
                        onClick={() =>
                          setChosen(on ? chosen.filter((value) => value !== platform) : [...chosen, platform])
                        }
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition-colors ${
                          on ? 'border-accent bg-line text-fg' : 'border-line text-muted hover:text-fg'
                        }`}
                      >
                        {platform}
                        <span
                          className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border text-[9px] ${
                            on ? 'border-accent bg-accent text-black' : 'border-line'
                          }`}
                        >
                          {current ? '…' : sent || on ? '✓' : ''}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  disabled={!chosen.length || busy >= 0}
                  onClick={post}
                  className="w-full rounded-full bg-accent py-3 text-xs font-bold uppercase text-black disabled:opacity-40"
                >
                  {busy >= 0
                    ? `Posting to ${chosen[busy]}… (${busy + 1}/${chosen.length})`
                    : chosen.length
                      ? `Share to ${chosen.length} platform${chosen.length > 1 ? 's' : ''}`
                      : 'Select a platform'}
                </button>
                <button
                  type="button"
                  disabled={busy >= 0}
                  onClick={closePicker}
                  className="mx-auto mt-3 block text-xs text-muted disabled:opacity-40"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
