import Image from 'next/image'
import { posterFrames } from '../poster-frames'
import type { OfferCardContent } from '../types'

export function PosterImage({ illustration }: Pick<OfferCardContent, 'illustration'>) {
	const { src, crop } = posterFrames[illustration]
	return (
		<div className='aspect-[4/3] w-full shrink-0 overflow-hidden border-b-4 border-primary'>
			<Image
				src={src}
				alt=''
				sizes='(min-width: 1152px) 640px, (min-width: 1024px) 57vw, (min-width: 768px) 85vw, 170vw'
				className={`block h-auto max-w-none ${crop}`}
			/>
		</div>
	)
}
