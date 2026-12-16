import { getPromotionRows, getServiceCards } from './service'
import { OfferGrid } from './ui/offer-grid'
import { PromotionList } from './ui/promotion-list'
import { SectionHeading } from './ui/section-heading'

export function ServicesSection() {
	return (
		<section
			id='services'
			aria-labelledby='services-title'
			className='flex scroll-mt-6 flex-col gap-8'
		>
			<SectionHeading id='services-title' number='01' title='Услуги' />
			<OfferGrid offers={getServiceCards()} />
		</section>
	)
}

export function PromotionsSection() {
	return (
		<section
			id='promotions'
			aria-labelledby='promotions-title'
			className='flex scroll-mt-6 flex-col gap-8'
		>
			<SectionHeading id='promotions-title' number='02' title='Акции' />
			<PromotionList rows={getPromotionRows()} />
		</section>
	)
}
