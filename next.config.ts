import type { NextConfig } from 'next'
import { METRICA_ID } from './modules/legal/analytics/settings'

const policy = [
	"default-src 'self'",
	"base-uri 'none'",
	"object-src 'none'",
	"frame-ancestors 'none'",
	"form-action 'self'",
	"img-src 'self' data:",
	"font-src 'self'",
	"style-src 'self' 'unsafe-inline'",
	// The static App Router build embeds hydration scripts.
	"script-src 'self' 'unsafe-inline'",
	"script-src-attr 'none'",
	METRICA_ID ? "connect-src 'self' https://mc.yandex.ru" : "connect-src 'self'",
].join('; ')

const nextConfig: NextConfig = {
	output: 'standalone',
	poweredByHeader: false,
	allowedDevOrigins: ['nozloy.ru', 'barberstate51.ru'],
	async headers() {
		return [{
			source: '/:path*',
			headers: [
				{ key: 'Referrer-Policy', value: 'no-referrer' },
				{ key: 'X-Content-Type-Options', value: 'nosniff' },
				{ key: 'X-Frame-Options', value: 'DENY' },
				{ key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
				...(process.env.NODE_ENV === 'production'
					? [{ key: 'Content-Security-Policy', value: policy }]
					: []),
			],
		}]
	},
}

export default nextConfig
