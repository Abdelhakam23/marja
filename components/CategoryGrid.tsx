'use client'

import Link from 'next/link'
import { useState } from 'react'
import { themes } from '@/lib/tokens'

type Item = { slug: string; title: string; tag: string; theme: 'd' | 'l' }

export default function CategoryGrid({ category, items }: { category: string; items: Item[] }) {
  const tags = ['الكل', ...Array.from(new Set(items.map((i) => i.tag)))]
  const [active, setActive] = useState('الكل')
  const shown = items.filter((i) => active === 'الكل' || i.tag === active)

  return (
    <>
      <div className="chips">
        {tags.map((t) => (
          <button key={t} className={t === active ? 'on' : ''} onClick={() => setActive(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="cg">
        {shown.map((item) => (
          <div className="cc2 cc" key={item.slug}>
            <Link href={`/${category}/${item.slug}`}>
              <div className="fr2" style={{ background: themes[item.theme].bg }}>
                <iframe src={`/preview/${item.slug}?card=1`} tabIndex={-1} loading="lazy" title={item.title} />
              </div>
              <div className="meta">
                <div>
                  <b>{item.title}</b>
                  <br />
                  <small>{item.tag}</small>
                </div>
                <span className="op">افتح ←</span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  )
}
