import { NextResponse } from 'next/server'
import { findComponent } from '@/data'

export function GET(_req: Request, { params }: { params: { slug: string } }) {
  const found = findComponent(params.slug)
  if (!found) return NextResponse.json({ error: 'not found' }, { status: 404 })
  return NextResponse.json({ category: found.category.key, ...found.component })
}
