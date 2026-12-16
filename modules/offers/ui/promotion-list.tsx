import { PaperPoster } from '@/components/shared/paper-poster'
import { BookingLink } from '@/modules/booking/ui/booking-link'
import { LEGAL_OPERATOR } from '@/modules/legal/content'
import type { PromotionRow } from '../types'

export function PromotionList({ rows }: { rows: readonly PromotionRow[] }) {
	return (
		<PaperPoster aria-label='Условия акций'>
			<ul className='divide-y divide-dashed divide-foreground/40 border-y-2 border-foreground'>
				{rows.map(row => (
					<li
						key={row.id}
						data-promotion-id={row.id}
						className='grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2 py-5 md:grid-cols-[1fr_1.6fr_8rem]'
					>
						<h3 className='font-oswald text-xl font-bold uppercase'>{row.title}</h3>
						<p className='col-start-1 row-start-2 col-span-2 leading-snug md:col-span-1 md:col-start-2 md:row-start-1'>
							{row.description}
						</p>
						<p className='text-right font-oswald text-2xl font-bold text-primary md:col-start-3'>
							{row.discount}
						</p>
						{row.pairPrice && (
							<p className='col-span-full text-sm font-semibold md:col-start-2'>
								За двоих со скидкой — {row.pairPrice}
							</p>
						)}
					</li>
				))}
			</ul>
			<div className='mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
				<p className='max-w-2xl text-sm leading-relaxed'>
					В YCLIENTS выберите услугу или парное предложение. Перед записью уточните
					итоговую стоимость и возможность совмещения скидок по телефону{' '}
					<a className='whitespace-nowrap underline underline-offset-2' href={LEGAL_OPERATOR.tel}>
						{LEGAL_OPERATOR.phone}
					</a>.
				</p>
				<BookingLink label='Выбрать услугу' className='rounded-none' />
			</div>
		</PaperPoster>
	)
}
