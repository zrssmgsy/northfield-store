import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export', // static site in /out, so GitHub Pages still works
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
}

export default config
