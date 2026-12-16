import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getBookingUrl, type BookingServiceId } from '@/modules/booking/content'

interface BookingLinkProps {
	className?: string
	accessibleLabel?: string
	label?: string
	id?: BookingServiceId
}

export function BookingLink({
	className,
	accessibleLabel,
	label = 'Записаться',
	id,
}: BookingLinkProps) {
	return (
		<Button asChild variant='poster-primary' size='poster' className={className}>
			<a
				href={getBookingUrl(id)}
				target='_blank'
				rel='noopener noreferrer'
				aria-label={accessibleLabel}
			>
				{label} <ArrowUpRight data-icon='inline-end' />
				<span className='sr-only'> (откроется в новой вкладке)</span>
			</a>
		</Button>
	)
}
