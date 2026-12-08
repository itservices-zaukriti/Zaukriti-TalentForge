/** @type {import('next').NextConfig} */
const staticExport = process.env.ZAUKRITI_STATIC_EXPORT === '1';

const nextConfig = {
  reactStrictMode: true,
  env: { NEXT_PUBLIC_ZAUKRITI_STATIC_EXPORT: staticExport ? '1' : '0' },
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
  },
  ...(staticExport ? {
    output: 'export',
    images: { unoptimized: true },
  } : {
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'zaukritievents.in',
          },
        ],
        destination: 'https://zaukriti.ai/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.zaukritievents.in',
          },
        ],
        destination: 'https://zaukriti.ai/:path*',
        permanent: true,
      },
    ]
  },
  }),
}

module.exports = nextConfig
