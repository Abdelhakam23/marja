import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { tokens } from './tokens'
import { wrapperClass } from './wrapper'

const cache = new Map<string, string>()

export async function compileCss(slug: string, markup: string) {
  const hit = cache.get(slug)
  if (hit) return hit

  const result = await postcss([
    tailwindcss({
      content: [{ raw: markup }, { raw: wrapperClass(true) + wrapperClass(false) }],
      theme: { extend: tokens },
    }),
  ]).process('@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined })

  cache.set(slug, result.css)
  return result.css
}
