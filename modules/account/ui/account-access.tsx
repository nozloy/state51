import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { YCLIENTS_PROFILE_URL } from '@/modules/booking/content'
import { LEGAL_OPERATOR } from '@/modules/legal/content'
import { AccountPanel } from './account-panel'

export function AccountAccess() {
	return (
		<AccountPanel title='Личный кабинет'>
			<p>
				Чтобы посмотреть свои записи, откройте кабинет YCLIENTS.
				На сайте сервиса нажмите «Войти» и укажите номер телефона,
				который использовали при записи.
			</p>
			<Button asChild variant='poster-primary' size='poster'>
				<a href={YCLIENTS_PROFILE_URL} target='_blank' rel='noopener noreferrer'>
					Открыть YCLIENTS <ArrowUpRight data-icon='inline-end' aria-hidden='true' />
					<span className='sr-only'> (откроется в новой вкладке)</span>
				</a>
			</Button>
			<p>
				Если войти не получается, позвоните в барбершоп по номеру{' '}
				<a className='whitespace-nowrap underline' href={LEGAL_OPERATOR.tel}>{LEGAL_OPERATOR.phone}</a>.
			</p>
			<Link className='underline' href='/invite-friend-info'>Вопросы по приглашениям и бонусам</Link>
		</AccountPanel>
	)
}
