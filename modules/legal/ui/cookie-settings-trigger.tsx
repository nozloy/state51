'use client'

import { Button } from '@/components/ui/button'
import { openCookieSettings } from '../analytics/consent-store'

export function CookieSettingsTrigger() {
	return (
		<Button type='button' className='h-10' onClick={openCookieSettings}>
			Настроить аналитику
		</Button>
	)
}
