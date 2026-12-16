import type { getPromotionRows, getServiceCards } from './service'

export type OfferCardContent = ReturnType<typeof getServiceCards>[number]
export type PromotionRow = ReturnType<typeof getPromotionRows>[number]
