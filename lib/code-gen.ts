import { tokens } from './tokens'
import type { Component } from '@/data/types'
import { cssVars, helpers, wrapperClass, type Look } from './wrapper'

const indent = (text: string, spaces: number) =>
  text
    .split('\n')
    .map((l) => ' '.repeat(spaces) + l)
    .join('\n')

const script = (c: Component) =>
  `<script>\n((root) => {\n${indent(helpers + c.js, 2)}\n})(document.currentScript.parentElement);\n</script>`

const wrapped = (c: Component, look: Look) =>
  `<div dir="rtl" class="${wrapperClass(c.padded)}" style="${cssVars(look)}">\n${c.html}\n${script(c)}\n</div>`

export function htmlCode(c: Component, look: Look) {
  const config = JSON.stringify({ theme: { extend: tokens } }, null, 2).replace(/\n/g, '\n  ')
  const head = `<script src="https://cdn.tailwindcss.com"></script>\n<script>\n  tailwind.config = ${config}\n</script>\n\n`
  return head + wrapped(c, look)
}

function toJsx(html: string) {
  return html
    .replace(/ class=/g, ' className=')
    .replace(/ for=/g, ' htmlFor=')
    .replace(/ tabindex=/g, ' tabIndex=')
    .replace(/ style="([^"]*)"/g, (_m, s: string) => {
      const pairs = s
        .split(';')
        .filter(Boolean)
        .map((p) => {
          const [k, ...v] = p.split(':')
          const key = k.trim().replace(/-([a-z])/g, (_x, ch: string) => ch.toUpperCase())
          return `'${key}': '${v.join(':').trim()}'`
        })
      return ` style={{ ${pairs.join(', ')} }}`
    })
}

export function reactCode(c: Component, look: Look) {
  const name = c.slug
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('')
  const vars = cssVars(look)
    .split(';')
    .filter(Boolean)
    .map((p) => {
      const [k, ...v] = p.split(':')
      return `'${k}': '${v.join(':')}'`
    })
    .join(', ')

  return [
    `import { useEffect, useRef } from 'react'`,
    ``,
    `export default function ${name}() {`,
    `  const root = useRef<HTMLDivElement>(null)`,
    ``,
    `  useEffect(() => {`,
    `    const run = (root: HTMLElement) => {`,
    indent(helpers + c.js, 6),
    `    }`,
    `    if (root.current) run(root.current)`,
    `  }, [])`,
    ``,
    `  return (`,
    `    <div ref={root} dir="rtl" className="${wrapperClass(c.padded)}" style={{ ${vars} } as React.CSSProperties}>`,
    indent(toJsx(c.html), 6),
    `    </div>`,
    `  )`,
    `}`,
    ``,
  ].join('\n')
}

export function fullFile(c: Component, look: Look, css: string) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${c.title}</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500&display=swap" rel="stylesheet">
<style>
${css}
</style>
</head>
<body>
${wrapped(c, look)}
</body>
</html>`
}
