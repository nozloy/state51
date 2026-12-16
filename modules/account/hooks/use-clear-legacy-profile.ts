'use client'

import { useEffect } from 'react'

export function useClearLegacyProfile() {
	useEffect(() => {
		try {
			// Do not deserialize or re-send any part of the old YCLIENTS session.
			window.localStorage.removeItem('yclients_user')
		} catch {
			// Storage may be disabled. The site no longer relies on a local profile.
		}
	}, [])
}
