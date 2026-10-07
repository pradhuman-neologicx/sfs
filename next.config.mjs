/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384],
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
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons', 'framer-motion', 'date-fns', 'lottie-react', 'embla-carousel-react'],
  },
}

export default nextConfig
