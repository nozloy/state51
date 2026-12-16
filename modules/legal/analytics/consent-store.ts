import { COOKIE_CONSENT_STORAGE_KEY, COOKIE_CONSENT_VERSION, COOKIE_SETTINGS_EVENT } from '../content'
import type { CookieConsentState, CookieConsentStored } from '../types'
import { CONSENT_VALID_DAYS, METRICA_ID } from './settings'

const CONSENT_CHANGE = 'state51:consent-changed'
const VALIDITY_MS = CONSENT_VALID_DAYS * 24 * 60 * 60 * 1000
const LEGACY_KEY = 'state51_cookie_consent_v2026-05-06'

type ConsentSnapshot = CookieConsentState | 'unavailable' | 'loading' | null

export function parseStoredConsent(raw: string | null, now: number): CookieConsentState | null {
	if (!raw) return null

	try {
		const choice = JSON.parse(raw) as Partial<CookieConsentStored> | null
		if (choice?.version !== COOKIE_CONSENT_VERSION || typeof choice.updatedAt !== 'string') {
			return null
		}

		const timestamp = Date.parse(choice.updatedAt)
		if (
			!Number.isFinite(timestamp) || new Date(timestamp).toISOString() !== choice.updatedAt ||
			timestamp > now || now - timestamp >= VALIDITY_MS
		) {
			return null
		}

		if (choice.state === 'necessary') return 'necessary'
		return choice.state === 'accepted' && METRICA_ID && choice.counterId === METRICA_ID
			? 'accepted'
			: null
	} catch {
		return null
	}
}

export function openCookieSettings() {
	window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))
}

export function readConsent(): ConsentSnapshot {
	try {
		return parseStoredConsent(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY), Date.now())
	} catch {
		return 'unavailable'
	}
}

export function saveConsent(state: CookieConsentState): boolean {
	if (state === 'accepted' && !METRICA_ID) return false

	const choice: CookieConsentStored = {
		state,
		counterId: state === 'accepted' ? METRICA_ID : null,
		version: COOKIE_CONSENT_VERSION,
		updatedAt: new Date().toISOString(),
	}

	try {
		window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(choice))
		window.dispatchEvent(new Event(CONSENT_CHANGE))
		return readConsent() === state
	} catch {
		// При исчерпании квоты запись может не пройти, но удаление остаётся доступным.
		try {
			window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY)
		} catch {
			// Вкладка продолжит работу без аналитики.
		}
		return false
	}
}

export function subscribeToConsent(refresh: () => void) {
	function handleStorage(event: StorageEvent) {
		if (event.key === null || event.key === COOKIE_CONSENT_STORAGE_KEY) refresh()
	}

	try {
		window.localStorage.removeItem(LEGACY_KEY)
		if (readConsent() === null) window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY)
	} catch {
		// Доступ к хранилищу необязателен для использования сайта.
	}

	window.addEventListener('storage', handleStorage)
	window.addEventListener('pageshow', refresh)
	document.addEventListener('visibilitychange', refresh)
	window.addEventListener(CONSENT_CHANGE, refresh)

	return () => {
		window.removeEventListener('storage', handleStorage)
		window.removeEventListener('pageshow', refresh)
		document.removeEventListener('visibilitychange', refresh)
		window.removeEventListener(CONSENT_CHANGE, refresh)
	}
}
