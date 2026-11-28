/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  experimental: {
    outputFileTracingIncludes: {
      '/api/css/[slug]': ['./node_modules/tailwindcss/lib/css/*.css'],
      '/api/code/[slug]': ['./node_modules/tailwindcss/lib/css/*.css'],
    },
  },
}

export default nextConfig
