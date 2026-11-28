import { NextResponse } from 'next/server'
import { categories, getComponents } from '@/data'

export function GET() {
  const data = categories.map((cat) => ({
    ...cat,
    components: getComponents(cat.key).map(({ slug, title, tag, theme, desc }) => ({ slug, title, tag, theme, desc })),
  }))
  return NextResponse.json(data)
}
