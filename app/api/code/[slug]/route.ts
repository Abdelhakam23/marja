import { NextResponse } from 'next/server'
import { findComponent } from '@/data'
import { compileCss } from '@/lib/compile-css'
import { fullFile, htmlCode, reactCode } from '@/lib/code-gen'
import type { Look } from '@/lib/wrapper'

export const runtime = 'nodejs'

const formats = ['html', 'react', 'css', 'full']

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  const found = findComponent(params.slug)
  if (!found) return NextResponse.json({ error: 'not found' }, { status: 404 })

  const q = new URL(req.url).searchParams
  const format = q.get('format') ?? 'html'
  if (!formats.includes(format)) return NextResponse.json({ error: 'bad format' }, { status: 400 })

  const c = found.component
  const look: Look = {
    theme: q.get('theme') === 'l' ? 'l' : q.get('theme') === 'd' ? 'd' : c.theme,
    accent: q.get('accent'),
    btn: q.get('btn') ?? '9999px',
    card: q.get('card') ?? '18px',
  }

  let body = ''
  if (format === 'html') body = htmlCode(c, look)
  if (format === 'react') body = reactCode(c, look)
  if (format === 'css' || format === 'full') {
    const css = await compileCss(c.slug, c.html + '\n' + c.js)
    body = format === 'css' ? css : fullFile(c, look, css)
  }

  return new NextResponse(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
