import type { Metadata } from 'next'
import { AnalyticsConsent } from '@/modules/legal/ui/analytics-consent'

export const metadata: Metadata = {
	title: 'Согласие на обработку персональных данных | Штат 51',
	description: 'Цель, состав данных и порядок отзыва согласия на веб-аналитику.',
}

export default function PersonalDataConsentPage() {
	return <AnalyticsConsent />
}
