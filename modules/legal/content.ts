import type { ConsentVersion, LegalDocLink } from './types'

export const LEGAL_DOC_VERSION: ConsentVersion = '2026-12-16'
export const COOKIE_CONSENT_VERSION: ConsentVersion = LEGAL_DOC_VERSION
export const COOKIE_CONSENT_STORAGE_KEY = `state51_cookie_consent_v${COOKIE_CONSENT_VERSION}`
export const COOKIE_SETTINGS_EVENT = 'state51:open-cookie-settings'
export const SALON_HOURS = process.env.NEXT_PUBLIC_SALON_HOURS?.trim()

export const LEGAL_DOC_LINKS: LegalDocLink[] = [
	{ href: '/privacy', label: 'Политика обработки персональных данных', shortLabel: 'Политика ПДн' },
	{ href: '/personal-data-consent', label: 'Согласие на обработку персональных данных', shortLabel: 'Согласие ПДн' },
	{ href: '/cookies', label: 'Настройки файлов cookie и аналитики', shortLabel: 'Настройки аналитики' },
]

export const SALON_ADDRESS = {
	region: 'Республика Татарстан',
	locality: 'Новое Шигалеево',
	street: 'ул. Габдуллы Тукая, 14',
}

export const LEGAL_OPERATOR = {
	name: 'ИП Мухамедшина Флора Джавдатовна',
	inn: '165908482856',
	ogrnip: '322169000149567',
	registeredOn: '11.08.2022',
	registrar: 'Межрайонная инспекция Федеральной налоговой службы № 18 по Республике Татарстан',
	address: `${SALON_ADDRESS.region}, с. ${SALON_ADDRESS.locality}, ${SALON_ADDRESS.street}`,
	email: 'info@barberstate51.ru',
	phone: '+7 (937) 520-00-51',
	tel: 'tel:+79375200051',
} as const
