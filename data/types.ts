export type Theme = 'd' | 'l'

export type Component = {
  slug: string
  title: string
  tag: string
  theme: Theme
  padded: boolean
  height: number
  desc: string
  swap: string
  html: string
  js: string
}

export type Category = {
  key: string
  name: string
  num: string
  desc: string
}
