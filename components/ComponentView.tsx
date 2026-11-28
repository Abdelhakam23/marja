'use client'

import { useEffect, useRef, useState } from 'react'
import type { Component } from '@/data/types'
import { accents } from '@/lib/guide'
import type { Look } from '@/lib/wrapper'
import { cssVars } from '@/lib/wrapper'

type Tab = 'h' | 'r' | 'c' | 'f'

const formats = { h: 'html', r: 'react', c: 'css', f: 'full' }

const radii = [
  { label: 'حاد', btn: '6px', card: '6px' },
  { label: 'ناعم', btn: '14px', card: '16px' },
  { label: 'كبسولة', btn: '9999px', card: '18px' },
]

const sizes = [
  { label: 'صغير', value: 14 },
  { label: 'عادي', value: 16 },
  { label: 'كبير', value: 18 },
]

export default function ComponentView({ component: c }: { component: Component }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [look, setLook] = useState<Look>({ theme: c.theme, accent: null, btn: '9999px', card: '18px' })
  const [mobile, setMobile] = useState(false)
  const [fontSize, setFontSize] = useState(16)
  const [tab, setTab] = useState<Tab>('h')
  const [height, setHeight] = useState(c.height)
  const [code, setCode] = useState('')
  const [copied, setCopied] = useState(false)

  const post = (msg: object) => frame.current?.contentWindow?.postMessage(msg, '*')

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const d = e.data || {}
      if (d.type === 'size' && d.slug === c.slug) setHeight(Math.max(220, Math.ceil(d.height)))
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [c.slug])

  useEffect(() => {
    const q = new URLSearchParams({ format: formats[tab], theme: look.theme, btn: look.btn, card: look.card })
    if (look.accent) q.set('accent', look.accent)
    let stale = false
    fetch(`/api/code/${c.slug}?${q}`)
      .then((r) => r.text())
      .then((text) => !stale && setCode(text))
    return () => {
      stale = true
    }
  }, [c.slug, tab, look])

  useEffect(() => {
    post({ type: 'vars', value: cssVars(look) })
  }, [look])

  useEffect(() => {
    post({ type: 'font', value: fontSize })
  }, [fontSize])

  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  const onLoad = () => {
    post({ type: 'vars', value: cssVars(look) })
    post({ type: 'font', value: fontSize })
  }

  return (
    <>
      <div className="ctl">
        <div className="sg">
          {(['d', 'l'] as const).map((t) => (
            <button key={t} className={look.theme === t ? 'on' : ''} onClick={() => setLook({ ...look, theme: t })}>
              {t === 'd' ? 'داكن' : 'فاتح'}
            </button>
          ))}
        </div>
        <div className="sg">
          <button className={!mobile ? 'on' : ''} onClick={() => setMobile(false)}>ديسكتوب</button>
          <button className={mobile ? 'on' : ''} onClick={() => setMobile(true)}>موبايل</button>
        </div>
      </div>

      <div className="cz">
        <h4>خصّصه وشوف النتيجة والكود على طول</h4>
        <div className="g">
          اللون
          {accents.map((a) => (
            <button
              key={a}
              className={'sw' + (look.accent === a || (!look.accent && a === accents[0]) ? ' on' : '')}
              style={{ background: a }}
              aria-label="لون"
              onClick={() => setLook({ ...look, accent: a })}
            />
          ))}
        </div>
        <div className="sg">
          {radii.map((r) => (
            <button key={r.label} className={look.btn === r.btn ? 'on' : ''} onClick={() => setLook({ ...look, btn: r.btn, card: r.card })}>
              {r.label}
            </button>
          ))}
        </div>
        <div className="sg">
          {sizes.map((s) => (
            <button key={s.label} className={fontSize === s.value ? 'on' : ''} onClick={() => setFontSize(s.value)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="stage2">
        <div className={'fr2' + (mobile ? ' m' : '')} style={{ background: look.theme === 'd' ? '#1b1f27' : '#f3f4f7' }}>
          <iframe ref={frame} src={`/preview/${c.slug}`} title={c.title} style={{ height }} onLoad={onLoad} />
        </div>
      </div>

      <div className="code">
        <div className="ch">
          <div className="sg">
            {([['h', 'HTML'], ['r', 'React'], ['c', 'CSS'], ['f', 'ملف كامل']] as const).map(([k, label]) => (
              <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{label}</button>
            ))}
          </div>
          <button className={'cp' + (copied ? ' ok' : '')} onClick={copy}>
            {copied ? 'تم النسخ' : 'نسخ الكود'}
          </button>
        </div>
        <pre>{code || '/* بيتحمّل... */'}</pre>
      </div>
    </>
  )
}
