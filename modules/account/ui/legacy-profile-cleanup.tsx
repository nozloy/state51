'use client'

import { useClearLegacyProfile } from '../hooks/use-clear-legacy-profile'

export function LegacyProfileCleanup() {
	useClearLegacyProfile()
	return null
}
