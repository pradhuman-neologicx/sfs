import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'strapi.schoolforschools.ai',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'strapi.schoolforschools.ai',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '160.187.167.213',
        port: '',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: '160.187.167.213',
        port: '',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '192.168.1.19',
        port: '1337',
        pathname: '/uploads/**',
      },
    ],
  },
}

export default nextConfig
