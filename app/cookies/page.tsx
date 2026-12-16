import type { Metadata } from 'next'
import { CookiePolicy } from '@/modules/legal/ui/cookie-policy'

export const metadata: Metadata = {
	title: 'Хранение настроек и веб-аналитика | Штат 51',
	description: 'Как сайт хранит ваш выбор и как отозвать согласие на аналитику.',
}

export default function CookiesPage() {
	return <CookiePolicy />
}
