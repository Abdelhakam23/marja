import { themes } from './tokens'

export const fontClass = "font-['IBM_Plex_Sans_Arabic']"

export function wrapperClass(padded: boolean) {
  return `bg-bg text-tx ${fontClass} text-[15px]` + (padded ? ' p-5 sm:p-8' : '')
}

export const helpers = 'const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];\n'

export type Look = { theme: 'd' | 'l'; accent: string | null; btn: string; card: string }

export function cssVars(look: Look) {
  const base = { ...themes[look.theme] }
  if (look.accent) base.ac = look.accent
  const vars = Object.entries(base).map(([k, v]) => `--${k}:${v}`)
  vars.push(`--r:${look.btn}`, `--rc:${look.card}`)
  return vars.join(';') + ';'
}
