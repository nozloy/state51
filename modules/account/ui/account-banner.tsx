import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PaperPoster } from '@/components/shared/paper-poster'
import { Button } from '@/components/ui/button'

export function AccountBanner() {
	return (
		<PaperPoster aria-labelledby='cabinet-title'>
			<div className='grid items-center gap-4 md:grid-cols-2'>
				<div className='flex flex-col gap-3'>
					<h2 id='cabinet-title' className='font-oswald text-4xl font-bold uppercase'>
						Мои <span className='text-primary'>записи</span>
					</h2>
					<p>Посмотрите дату и время визита в личном кабинете YCLIENTS.</p>
					<Link href='/invite-friend-info' className='text-sm underline'>Ранее выданные приглашения</Link>
				</div>
				<Image
					src='/brand51/generated/invite-friend-illustration.webp'
					alt=''
					width={1254}
					height={1254}
					sizes='(min-width: 768px) 268px, 90vw'
					className='mx-auto w-full max-w-xs'
				/>
				<Button asChild variant='poster' size='poster' className='md:col-span-2'>
					<Link href='/profile'>
						Личный кабинет <ArrowRight data-icon='inline-end' aria-hidden='true' />
					</Link>
				</Button>
			</div>
		</PaperPoster>
	)
}
