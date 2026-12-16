export type ConsentVersion = `${number}-${number}-${number}`

export type CookieConsentState = 'accepted' | 'necessary'

export interface CookieConsentStored {
	state: CookieConsentState
	version: ConsentVersion
	updatedAt: string
	counterId: string | null
}

export interface LegalDocLink {
	href: '/privacy' | '/personal-data-consent' | '/cookies'
	label: string
	shortLabel: string
}
