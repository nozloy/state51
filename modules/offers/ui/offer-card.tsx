import { Card } from '@/components/ui/card'
import { BookingLink } from '@/modules/booking/ui/booking-link'
import { visitDiscountPercent } from '../promotions'
import type { OfferCardContent } from '../types'
import { PosterImage } from './poster-image'

export function OfferCard({ offer }: { offer: OfferCardContent }) {
	return (
		<Card
			className="gap-0 rounded-none border-foreground/40 bg-[url('/brand51/generated/invite-friend-paper.webp')] [background-size:640px_640px] p-2"
			data-offer-id={offer.id}
		>
			<div className='flex h-full flex-col border border-foreground/60'>
				<PosterImage illustration={offer.illustration} />
				<div className='flex grow flex-col gap-3 p-4'>
					<h3 className='font-oswald text-2xl leading-tight font-bold uppercase'>
						{offer.title}
					</h3>
					<p className='mb-2 grow text-sm leading-relaxed'>{offer.description}</p>
					<div className='flex items-center justify-between gap-3 border-t border-dashed border-foreground/50 pt-3'>
						<span className='font-oswald text-2xl font-bold'>{offer.price}</span>
						<span className='text-sm'>{offer.duration}</span>
					</div>
					<p className='text-sm font-medium text-primary'>
						По <a href='#promotions' className='underline underline-offset-2'>акции</a> со скидкой {visitDiscountPercent}% — {offer.visitPrice}
					</p>
					<BookingLink
						id={offer.id}
						accessibleLabel={`Записаться — ${offer.title}, YCLIENTS (откроется в новой вкладке)`}
						className='w-full rounded-none'
					/>
				</div>
			</div>
		</Card>
	)
}
