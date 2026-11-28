import type { Config } from 'tailwindcss'
import { tokens } from './lib/tokens'

const config: Config = {
  content: ['./data/**/*.ts', './lib/wrapper.ts'],
  theme: { extend: tokens },
  plugins: [],
}

export default config
