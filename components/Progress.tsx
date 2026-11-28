'use client'

import { useEffect, useRef } from 'react'

export default function Progress() {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - innerHeight
      if (bar.current) bar.current.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%'
    }
    addEventListener('scroll', onScroll)
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return <div id="pg" ref={bar} />
}
