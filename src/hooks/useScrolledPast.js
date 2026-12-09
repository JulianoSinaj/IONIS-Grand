import { useEffect, useState } from 'react'

/**
 * true once the page has scrolled past `offset` px.
 * `offset` may be a function (re-evaluated on resize), e.g. () => heroHeight.
 */
export default function useScrolledPast(offset) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const limit = typeof offset === 'function' ? offset() : offset
      setPast(window.scrollY > limit)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [offset])
  return past
}
