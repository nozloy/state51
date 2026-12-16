import type { Metadata } from 'next'
import { AccountAccess } from '@/modules/account/ui/account-access'

export const metadata: Metadata = {
	title: 'Личный кабинет | Штат 51',
	description: 'Управляйте своими записями в личном кабинете YCLIENTS.',
	robots: { index: false },
}

export default function ProfilePage() {
	return <AccountAccess />
}
