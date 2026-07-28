import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Reset scroll on route change. When the location carries a hash (the nav
 * links to /#tarifs, /#pourqui…), scroll to that section instead — the target
 * may not exist yet on the frame the route mounts, so retry on the next frame.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }
    const id = hash.slice(1)
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    jump()
    const raf = requestAnimationFrame(jump)
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash])

  return null
}
