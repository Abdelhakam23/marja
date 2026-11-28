'use client'

import { useState } from 'react'

type Props = { title: string; theme: 'd' | 'l'; html: string }

export default function NavFrame({ title, theme, html }: Props) {
  const [mode, setMode] = useState<'pv' | 'cd'>('pv')
  const [copied, setCopied] = useState(false)
  const code = html.replace(/></g, '>\n<')

  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  const track = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', e.clientX - r.left + 'px')
    el.style.setProperty('--my', e.clientY - r.top + 'px')
  }

  return (
    <div className={`fr ${theme}`} onMouseMove={track}>
      <div className="tb">
        <span>{title}</span>
        <div className="tg">
          <button className={mode === 'pv' ? 'on' : ''} onClick={() => setMode('pv')}>معاينة</button>
          <button className={mode === 'cd' ? 'on' : ''} onClick={() => setMode('cd')}>الكود</button>
          <button className={'cp' + (copied ? ' ok' : '')} onClick={copy}>{copied ? 'تم النسخ' : 'نسخ'}</button>
        </div>
      </div>
      {mode === 'pv' ? (
        <div className="pv">
          <div dangerouslySetInnerHTML={{ __html: html }} />
          <div className="sk"><i /><i /></div>
        </div>
      ) : (
        <pre className="cd"><code>{code}</code></pre>
      )}
    </div>
  )
}
