import type { StaticImageData } from 'next/image'
import haircut from '@/public/brand51/client/haircut-framed.webp'
import comfort from '@/public/brand51/client/comfort-framed.webp'
import kids from '@/public/brand51/client/kids.webp'
import shave from '@/public/brand51/client/shave-framed.webp'
import wax from '@/public/brand51/client/wax-framed.webp'
import beard from '@/public/brand51/client/beard-shape.webp'
import type { OfferCardContent } from './types'

// These crops show only the illustrations, without the slogans and old offer text.
export const posterFrames = {
	haircut: { src: haircut, crop: 'w-[159%] -translate-x-[33%] -translate-y-[15%]' },
	comfort: { src: comfort, crop: 'w-[218%] -translate-x-[47%] -translate-y-[5%]' },
	kids: { src: kids, crop: 'w-[152%] -translate-x-[30%] -translate-y-[6%]' },
	shave: { src: shave, crop: 'w-[165%] -translate-x-[35%] -translate-y-[11%]' },
	wax: { src: wax, crop: 'w-[193%] -translate-x-[28%] -translate-y-[15%]' },
	beard: { src: beard, crop: 'w-[187%] -translate-x-[42%] -translate-y-[7%]' },
} satisfies Record<OfferCardContent['illustration'], { src: StaticImageData; crop: string }>
