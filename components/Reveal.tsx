'use client'

import { useEffect, useRef } from 'react'

type Props = { as?: 'section' | 'div'; className?: string; id?: string; children: React.ReactNode }

export default function Reveal({ as: Tag = 'section', className = '', id, children }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && el.classList.add('in')),
      { threshold: 0.08 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    // @ts-expect-error ref type differs per tag
    <Tag ref={ref} id={id} className={`rv ${className}`}>
      {children}
    </Tag>
  )
}
