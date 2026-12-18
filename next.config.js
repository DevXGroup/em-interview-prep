// Security headers live here, not in vercel.json: Vercel did not apply the
// vercel.json `headers` block to the prerendered home page (live check 2026-12-18),
// while next.config headers() ship in the routes manifest for every route.
const securityHeaders = Object.entries({
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  // Framing and plugin limits only; a script CSP needs its own review.
  'Content-Security-Policy': "frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
  // Vercel sends `*` on static responses by default. Nothing reads this site
  // cross-origin, so pin it to the site itself.
  'Access-Control-Allow-Origin': 'https://interviewprep.devxgroup.io',
}).map(([key, value]) => ({ key, value }))

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

module.exports = nextConfig
