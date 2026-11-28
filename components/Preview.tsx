'use client'

import { useEffect, useRef } from 'react'
import { cssVars, helpers, wrapperClass } from '@/lib/wrapper'
import type { Component } from '@/data/types'

type Props = { component: Component; card: boolean }

export default function Preview({ component, card }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const run = new Function('root', '$', '$$', component.js)
    run(
      el,
      (s: string) => el.querySelector(s),
      (s: string) => [...el.querySelectorAll(s)],
    )

    if (card) return

    const send = () => parent.postMessage({ type: 'size', slug: component.slug, height: el.getBoundingClientRect().height }, '*')
    const observer = new ResizeObserver(send)
    observer.observe(el)
    send()

    const onMessage = (e: MessageEvent) => {
      const d = e.data || {}
      if (d.type === 'vars') el.setAttribute('style', d.value)
      if (d.type === 'font') document.documentElement.style.fontSize = d.value + 'px'
    }
    window.addEventListener('message', onMessage)
    return () => {
      observer.disconnect()
      window.removeEventListener('message', onMessage)
    }
  }, [component, card])

  const style = cssVars({ theme: component.theme, accent: null, btn: '9999px', card: '18px' })
  const cls = wrapperClass(component.padded) + (card ? ' min-h-screen' : '')

  return (
    <div
      ref={root}
      id="c"
      dir="rtl"
      className={cls}
      style={Object.fromEntries(style.split(';').filter(Boolean).map((p) => p.split(':')))}
      dangerouslySetInnerHTML={{ __html: component.html }}
    />
  )
}
