import { promotions, visitDiscountPercent } from './promotions'
import { services } from './services'

const rubleFormatter = new Intl.NumberFormat('ru-RU', {
	style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
})

export function formatRubles(priceRub: number): string {
	return rubleFormatter.format(priceRub)
}

export function calculateDiscountedPrice(priceRub: number, percent: number): number {
	return Math.round(priceRub * (100 - percent) / 100)
}

export function getServiceCards() {
	return services.map(service => ({
		...service,
		price: formatRubles(service.priceRub),
		visitPrice: formatRubles(calculateDiscountedPrice(service.priceRub, visitDiscountPercent)),
	}))
}

export function getPromotionRows() {
	return promotions.map(({ id, title, description, discountPercent, pairPriceRub }) => ({
		id,
		title,
		description,
		discount: `−${discountPercent}%`,
		pairPrice: pairPriceRub === undefined ? null : formatRubles(pairPriceRub),
	}))
}
