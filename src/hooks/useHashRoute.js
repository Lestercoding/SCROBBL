import { useEffect, useState } from 'react'

// "#music/drum" -> { page: 'music', id: 'drum' }. No router library needed.
// The same parser handles album pages (#album/<albumId>) and any future detail view.
const safeDecode = (value) => {
  if (!value) return undefined
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

const parse = () => {
  const raw = location.hash.replace(/^#/, '') || 'login'
  const [page, ...rest] = raw.split('/')
  return { page: page || 'login', id: safeDecode(rest.join('/')) }
}

export default function useHashRoute() {
  const [route, setRoute] = useState(parse)

  useEffect(() => {
    const onChange = () => {
      setRoute(parse())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const go = (page, id) => {
    const next = id !== undefined && id !== null && id !== '' ? `${page}/${encodeURIComponent(id)}` : page
    if (location.hash.replace(/^#/, '') === next) return
    location.hash = next
  }

  return { ...route, go }
}
