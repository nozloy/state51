interface PromotionOffer {
	id: string
	title: string
	discountPercent: number
	description: string
	pairPriceRub?: number
}

export const visitDiscountPercent = 20

export const promotions: readonly PromotionOffer[] = [
	{
		id: 'first-visit',
		title: 'Первый визит',
		discountPercent: visitDiscountPercent,
		description: 'Для новых клиентов на любую услугу из прайса.',
	},
	{
		id: 'return-28-days',
		title: 'Повторный визит',
		discountPercent: visitDiscountPercent,
		description: 'На все услуги, если вы возвращаетесь в течение 28 дней.',
	},
	{
		id: 'sons',
		title: 'Сын + сын',
		discountPercent: 20,
		description: 'Две детские стрижки за один визит. Оба сына младше 14 лет.',
		pairPriceRub: 2240,
	},
	{
		id: 'friends',
		title: 'Друг + друг',
		discountPercent: 20,
		description: 'Две мужские стрижки при совместном визите.',
		pairPriceRub: 2880,
	},
	{
		id: 'father-son',
		title: 'Отец + сын',
		discountPercent: 20,
		description: 'Мужская и детская стрижки за один визит. Сыну до 14 лет.',
		pairPriceRub: 2560,
	},
	{
		id: 'grandfather-grandson',
		title: 'Дед + внук',
		discountPercent: 20,
		description: 'Две стрижки при совместном визите деда и внука.',
		pairPriceRub: 2560,
	},
	{
		id: 'other-barbershop',
		title: 'Из другого барбершопа',
		discountPercent: 50,
		description: 'Покажите оплату стрижки в другом барбершопе за последние 30 дней. Скройте личные и банковские данные. Уточните у администратора, на какие услуги действует скидка.',
	},
]
