import { useEffect, useState } from 'react'
import { scroll } from '@/lib/scroll'

const clean = (p) => p.replace(/\/+$/, '') || '/'

export function navigate(to) {
  if (to === clean(window.location.pathname)) return
  window.history.pushState({}, '', to)
  if (scroll.lenis) scroll.lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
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
