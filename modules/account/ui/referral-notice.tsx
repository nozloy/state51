import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BookingLink } from '@/modules/booking/ui/booking-link'
import { LEGAL_OPERATOR } from '@/modules/legal/content'
import { AccountPanel } from './account-panel'

export function ReferralNotice() {
	return (
		<AccountPanel title='Приглашения и бонусы'>
			<p>Новые приглашения и автоматическое начисление бонусов на сайте временно приостановлены.</p>
			<p>
				Если вы уже пригласили друга или получили приглашение, свяжитесь с администратором.
				Он проверит условия и статус начисления. Пароль и коды из сообщений сообщать не нужно.
			</p>
			<Button asChild variant='poster-primary' size='poster'>
				<a href={LEGAL_OPERATOR.tel}>
					<Phone data-icon='inline-start' aria-hidden='true' /> {LEGAL_OPERATOR.phone}
				</a>
			</Button>
			<BookingLink />
		</AccountPanel>
	)
}
