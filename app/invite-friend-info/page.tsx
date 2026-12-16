import type { Metadata } from 'next'
import { ReferralNotice } from '@/modules/account/ui/referral-notice'

export const metadata: Metadata = {
	title: 'Ранее выданные приглашения | Штат 51',
	description: 'Как уточнить статус приглашения или начисления у администратора.',
	robots: { index: false },
}

export default function InviteFriendInfo() {
	return <ReferralNotice />
}
