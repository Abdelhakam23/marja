import { NextResponse } from 'next/server'
import { findComponent } from '@/data'
import { compileCss } from '@/lib/compile-css'

export const runtime = 'nodejs'

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const found = findComponent(params.slug)
  if (!found) return NextResponse.json({ error: 'not found' }, { status: 404 })
  const { html, js } = found.component
  const css = await compileCss(params.slug, html + '\n' + js)
  return new NextResponse(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
}
