import { LEGAL_OPERATOR, SALON_ADDRESS } from '@/modules/legal/content'

const site = 'https://barberstate51.ru'

export const salonDescription = 'Мужские и детские стрижки, оформление бороды и бритьё в барбершопе «Штат 51» в селе Новое Шигалеево.'

export const salonSchema = {
	'@context': 'https://schema.org',
	'@type': 'HairSalon',
	name: 'Штат 51',
	url: site,
	image: `${site}/logo.png`,
	logo: `${site}/logo.png`,
	telephone: LEGAL_OPERATOR.phone,
	email: LEGAL_OPERATOR.email,
	description: salonDescription,
	address: {
		'@type': 'PostalAddress',
		streetAddress: SALON_ADDRESS.street,
		addressLocality: SALON_ADDRESS.locality,
		addressRegion: SALON_ADDRESS.region,
		addressCountry: 'RU',
	},
}
