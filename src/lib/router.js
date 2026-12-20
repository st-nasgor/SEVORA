import { useEffect, useState } from 'react'

const clean = (p) => p.replace(/\/+$/, '') || '/'

export function navigate(to) {
  if (to === clean(window.location.pathname)) return
  window.history.pushState({}, '', to)
  window.dispatchEvent(new Event('routechange'))
}

export function useRoute() {
  const [path, setPath] = useState(() => clean(window.location.pathname))
  useEffect(() => {
    const update = () => setPath(clean(window.location.pathname))
    window.addEventListener('popstate', update)
    window.addEventListener('routechange', update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener('routechange', update)
    }
  }, [])
  return path
}
