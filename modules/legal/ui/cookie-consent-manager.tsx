'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useCookieConsent } from '../hooks/use-cookie-consent'

export function CookieConsentManager() {
	const { active, visible, canEnable, unavailable, accept, decline, close } = useCookieConsent()
	if (!visible) return null

	return (
		<section
			role='dialog'
			aria-labelledby='analytics-title'
			aria-describedby='analytics-message'
			className='fixed bottom-[var(--bottom-menu-clearance)] left-1/2 z-40 max-h-[calc(100dvh-var(--bottom-menu-clearance)-1rem)] w-[calc(100%-1rem)] max-w-[414px] -translate-x-1/2 overflow-auto rounded-xl border bg-card p-4 text-foreground shadow-lg'
		>
			<h2 id='analytics-title' className='mb-1 font-bold'>
				{active ? 'Аналитика разрешена' : 'Настройки аналитики'}
			</h2>
			<p id='analytics-message' className='text-sm leading-relaxed text-muted-foreground'>
				{unavailable ? (
					<>Не удалось сохранить или прочитать выбор. В этой вкладке аналитика отключена.
					Чтобы отменить прежнее разрешение во всём браузере, удалите данные сайта. </>
				) : canEnable ? (
					<>С вашего разрешения Яндекс Метрика подсчитает просмотры главной страницы.
					Сервис увидит IP-адрес и сведения о браузере. Выбор можно изменить в любой момент. </>
				) : (
					<>Счётчик отключён. Можно отменить ранее выданное разрешение. </>
				)}
				<Link href='/cookies' target='_blank' rel='noopener noreferrer' className='underline'>
					Как это работает
				</Link>
				{canEnable && (
					<Link href='/personal-data-consent' target='_blank' rel='noopener noreferrer' className='ml-2 underline'>
						Текст согласия
					</Link>
				)}
			</p>
			{unavailable ? (
				<Button type='button' onClick={close} className='mt-3 w-full'>Закрыть</Button>
			) : (
				<div className='mt-3 grid grid-cols-1 gap-2 min-[410px]:grid-cols-2'>
					<Button type='button' variant='outline' onClick={decline} className='h-10 px-2'>
						{active || !canEnable ? 'Отозвать согласие' : 'Только необходимые'}
					</Button>
					{canEnable && !active ? (
						<Button type='button' onClick={accept} className='h-10 px-2'>
							Разрешить аналитику
						</Button>
					) : (
						<Button type='button' onClick={close} className='h-10 px-2'>Закрыть</Button>
					)}
				</div>
			)}
		</section>
	)
}
