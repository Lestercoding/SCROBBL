import { useEffect } from 'react'
import Card from './Card'

export default function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/70 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <Card className="w-full max-w-sm p-4">
        <div onClick={(e) => e.stopPropagation()}>
          <div className="mb-3 flex items-center justify-between">
            <b>{title}</b>
            <button onClick={onClose} aria-label="Close" className="text-muted hover:text-fg">✕</button>
          </div>
          {children}
        </div>
      </Card>
    </div>
  )
}
