import { Logo } from '@/components/ui/logo'
import { SALON_ADDRESS } from '@/modules/legal/content'
import { HomeStory } from './home-story'

export function HomeIntro() {
	return (
		<header className='flex flex-col gap-6'>
			<div className='flex items-center justify-between gap-4 border-y border-foreground/30 py-3 font-oswald text-xs uppercase tracking-[0.12em] sm:text-sm'>
				<p>{SALON_ADDRESS.locality} · {SALON_ADDRESS.street}</p>
				<p className='shrink-0'>С 2022 года</p>
			</div>
			<div className='grid grid-cols-2 items-center gap-x-4 gap-y-6 py-4 md:gap-x-12 md:py-8'>
				<h1 className='sr-only'>Барбершоп «Штат 51»</h1>
				<Logo className='hidden w-full md:col-start-1 md:row-start-1 md:block' />
				<div className='col-span-2 md:col-span-1 md:col-start-2 md:row-start-1'>
					<HomeStory />
				</div>
			</div>
		</header>
	)
}
