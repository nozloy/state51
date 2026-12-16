import type { Metadata } from 'next'
import { PrivacyPolicy } from '@/modules/legal/ui/privacy-policy'

export const metadata: Metadata = {
	title: 'Политика обработки персональных данных | Штат 51',
	description: 'Как обрабатываются обращения и данные посетителей сайта «Штат 51».',
}

export default function PrivacyPage() {
	return <PrivacyPolicy />
}
