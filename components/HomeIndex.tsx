'use client'

import { useState } from 'react'
import { toArabic } from '@/lib/digits'

type Row = { key: string; name: string; num: string; count: number; nav: string }

export default function HomeIndex({ rows }: { rows: Row[] }) {
  const [current, setCurrent] = useState(rows[0])
  const [swapping, setSwapping] = useState(false)

  const show = (row: Row) => {
    if (row.key === current.key) return
    setSwapping(true)
    setTimeout(() => {
      setCurrent(row)
      setSwapping(false)
    }, 220)
  }

  return (
    <div className="ig">
      <div className="list">
        {rows.map((r) => (
          <a className="r" href={`#s-${r.key}`} key={r.key} onMouseEnter={() => show(r)}>
            <small>{r.num}</small>
            <b>{r.name}</b>
            <em>{toArabic(r.count)} كومبوننت</em>
            <span className="n2">←</span>
          </a>
        ))}
      </div>
      <div className="pvp">
        <div className="lab">
          <span>{current.name}</span>
          <span>معاينة حيّة</span>
        </div>
        <div className={'stagebox fr d' + (swapping ? ' sw' : '')}>
          <div className="inner" dangerouslySetInnerHTML={{ __html: current.nav }} />
        </div>
      </div>
    </div>
  )
}
