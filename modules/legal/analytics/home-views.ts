import { readConsent } from './consent-store'
import { METRICA_ID } from './settings'

export function countHomeView(signal: AbortSignal) {
	const root = window.location.origin + '/'
	if (!METRICA_ID || window.location.href !== root || readConsent() !== 'accepted') return

	// Пикселю нужен адрес просмотренной страницы. Передаём только корень сайта,
	// без стороннего скрипта, исходной ссылки перехода, параметров и файлов cookie.
	void fetch(`https://mc.yandex.ru/watch/${METRICA_ID}`, {
		credentials: 'omit',
		referrer: root,
		referrerPolicy: 'origin',
		redirect: 'error',
		cache: 'no-store',
		signal,
	}).catch(() => {
		// Не повторяем запрос при отмене, сетевой ошибке или блокировке аналитики.
	})
}
