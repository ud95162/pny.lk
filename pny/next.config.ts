/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'shop.creative.lk',
        port: '',
        pathname: '**',      },
      {
        protocol: 'https',
        hostname: 'creative.lk',
        port: '',
        pathname: '**',      },
      {
        protocol: 'https',
        hostname: 'www.pny.com.tw',
        port: '',
        pathname: '**',      },
      {
        protocol: 'https',
        hostname: 'm.media-amazon.com',
        port: '',
        pathname: '**',      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '**',      }
    ],
    // Alternative: Allow all domains (less secure, use with caution)
    // domains: ['shop.creative.lk', 'creative.lk', 'www.pny.com.tw', 'm.media-amazon.com', 'via.placeholder.com'],
  },
}

module.exports = nextConfig