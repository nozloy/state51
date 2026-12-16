import type { BookingServiceId } from '../booking/content'

interface ServiceOffer {
	id: BookingServiceId
	title: string
	priceRub: number
	duration: string
	description: string
	illustration: string
}

export const services = [
	{
		id: 's12349281',
		title: 'Мужская стрижка',
		priceRub: 1800,
		duration: '50 мин',
		description: 'Мытьё с горячим компрессом, стрижка, окантовка и укладка.',
		illustration: 'haircut',
	},
	{
		id: 's18366430',
		title: 'Стрижка «Комфорт»',
		priceRub: 2000,
		duration: '1 ч',
		description:
			'Мужская стрижка и воск для одной зоны на выбор — нос, брови или уши. Бесплатная корректировка стрижки в течение 14 дней.',
		illustration: 'comfort',
	},
	{
		id: 's10644864',
		title: 'Детская стрижка',
		priceRub: 1400,
		duration: '30 мин',
		description: 'Стрижка и укладка для детей до 14 лет.',
		illustration: 'kids',
	},
	{
		id: 's10644898',
		title: 'Бритьё головы или лица',
		priceRub: 1400,
		duration: '40 мин',
		description: 'Горячие компрессы, бритьё одноразовым лезвием, холодный компресс и уход после бритья.',
		illustration: 'shave',
	},
	{
		id: 's10672389',
		title: 'Воск для одной зоны',
		priceRub: 300,
		duration: '5 мин',
		description: 'Удаление волос в области носа или межбровья. Дополнительную зону и её стоимость согласуйте с мастером заранее.',
		illustration: 'wax',
	},
	{
		id: 's10644202',
		title: 'Оформление бороды',
		priceRub: 1400,
		duration: '40 мин',
		description: 'Моделирование бороды и усов, горячий компресс, бритьё и уход за кожей.',
		illustration: 'beard',
	},
] as const satisfies readonly ServiceOffer[]

// Не предлагать онлайн до проверки процедуры и доступности отдельных услуг в YCLIENTS.
export const unpublishedServices = [
	{ id: 's18366466', title: 'Стрижка «Бизнес»', priceRub: 3200, description: 'Мужская стрижка и антивозрастной уход EGIA.' },
	{ id: 'correction', title: 'Корректировка стрижки', priceRub: 800 },
	{ id: 'wash', title: 'Мытьё головы', priceRub: 300 },
] as const
