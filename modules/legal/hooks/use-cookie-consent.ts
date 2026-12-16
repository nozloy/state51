'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { readConsent, saveConsent, subscribeToConsent } from '../analytics/consent-store'
import { countHomeView } from '../analytics/home-views'
import { METRICA_ID } from '../analytics/settings'
import { COOKIE_SETTINGS_EVENT } from '../content'
import type { CookieConsentState } from '../types'

function useHomeView(allowed: boolean) {
	useEffect(() => {
		if (!allowed) return

		const controller = new AbortController()
		const timer = window.setTimeout(() => countHomeView(controller.signal), 0)
		return () => {
			window.clearTimeout(timer)
			controller.abort()
		}
	}, [allowed])
}

export function useCookieConsent() {
	const home = usePathname() === '/'
	const choice = useSyncExternalStore(subscribeToConsent, readConsent, () => 'loading' as const)
	const [requested, setRequested] = useState(false)
	const [saveFailed, setSaveFailed] = useState(false)
	const unavailable = saveFailed || choice === 'unavailable'
	const active = !unavailable && choice === 'accepted'
	useHomeView(active && home)

	useEffect(() => {
		const open = () => setRequested(true)
		window.addEventListener(COOKIE_SETTINGS_EVENT, open)
		return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, open)
	}, [])

	function choose(state: CookieConsentState) {
		const saved = saveConsent(state)
		setSaveFailed(!saved)
		setRequested(!saved)
	}

	return {
		active,
		visible: requested || (home && !!METRICA_ID && !unavailable && choice === null),
		canEnable: !!METRICA_ID && !unavailable,
		unavailable,
		accept: () => choose('accepted'),
		decline: () => choose('necessary'),
		close: () => setRequested(false),
	}
}
