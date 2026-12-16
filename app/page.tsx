import { Footer } from '@/components/shared/footer'
import { Telegram } from '@/components/shared/telegram'
import { AccountBanner } from '@/modules/account/ui/account-banner'
import { HomeIntro } from '@/modules/home/ui/home-intro'
import { PromotionsSection, ServicesSection } from '@/modules/offers/sections'

export default function Home() {
	return (
		<main className='mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 pt-6 pb-12 md:gap-20 md:px-6'>
			<HomeIntro />
			<ServicesSection />
			<PromotionsSection />
			<div className='grid gap-6 border-t border-foreground/25 pt-8 md:grid-cols-2 md:items-start'>
				<AccountBanner />
				<Telegram />
			</div>
			<Footer />
		</main>
	)
}
