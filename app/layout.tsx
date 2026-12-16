import type { Metadata } from 'next'
import { Roboto, Oswald } from 'next/font/google'
import './globals.css'
import { LegacyProfileCleanup } from '@/modules/account/ui/legacy-profile-cleanup'
import { salonDescription, salonSchema } from '@/modules/home/salon-schema'
import { Menu } from '@/components/shared/menu'
import { CookieConsentManager } from '@/modules/legal/ui/cookie-consent-manager'

const roboto = Roboto({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '700'],
	variable: '--font-body',
})

const oswald = Oswald({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '700'],
	variable: '--font-display',
})

export const metadata: Metadata = {
	title: 'Барбершоп «Штат 51» | Новое Шигалеево, Царёво',
	description: salonDescription,
	icons: { icon: '/logo.png' },
	verification: {
		other: {
			'business-profile-verification': '4Lt7bdDf4acd2xzZjsrgwADT5zeOqvbq_8BnpaPx49k',
		},
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='ru'>
			<body
				className={`${roboto.variable} ${oswald.variable} antialiased font-sans min-h-dvh`}
			>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(salonSchema).replace(/</g, '\\u003c') }}
				/>
				<LegacyProfileCleanup />
				{children}
				<Menu />
				<CookieConsentManager />
			</body>
		</html>
	)
}
