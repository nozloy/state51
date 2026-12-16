import Link from 'next/link'
import { CONSENT_VALID_DAYS, METRICA_ID } from '../analytics/settings'
import { COOKIE_CONSENT_VERSION, LEGAL_OPERATOR } from '../content'
import { CookieSettingsTrigger } from './cookie-settings-trigger'
import { LegalPageShell } from './legal-page-shell'

export function CookiePolicy() {
	return (
		<LegalPageShell
			title='Хранение настроек и веб-аналитика'
			description='Для просмотра сайта и перехода к записи согласие на аналитику не требуется.'
		>
			<div className='flex flex-col gap-5'>
				<section>
					<h2>Ваш выбор</h2>
					<p>
						{METRICA_ID
							? 'Без вашего разрешения сайт не отправляет сведения о просмотрах в Яндекс Метрику.'
							: 'В этой версии сайта счётчик Яндекс Метрики отключён.'}
					</p>
					<CookieSettingsTrigger />
					<p>
						Вы можете отозвать согласие в настройках выше. Новые запросы прекратятся
						во вкладках этого сайта с общим хранилищем браузера. Уже переданные
						сведения отзыв автоматически не удаляет.
					</p>
				</section>
				<section>
					<h2>Что сохраняет браузер</h2>
					<p>
						После выбора сайт сохраняет в локальном хранилище браузера
						(localStorage) решение, дату, версию правил и при согласии номер счётчика.
						Сайт учитывает выбор до {CONSENT_VALID_DAYS} дней. Если хранилище
						недоступно, аналитика не включается. Вы можете удалить данные сайта
						в настройках браузера.
					</p>
				</section>
				<section>
					<h2>Как считаются просмотры</h2>
					<p>
						Если счётчик включён и вы разрешили аналитику, браузер при просмотре
						главной страницы без параметров и якорей отправляет запрос в Яндекс Метрику.
						Цель — определить число просмотров. Сервис получает адрес главной страницы,
						номер счётчика, IP-адрес и технические сведения браузера.
					</p>
					<p>
						Сайт не передаёт в счётчик ссылку, с которой вы пришли, значения полей
						или файлы cookie. Запись сеансов через Вебвизор и отслеживание нажатий
						отключены. После перехода в сервис записи действуют правила этого сервиса.
					</p>
					<a
						href='https://yandex.ru/legal/confidential/ru/'
						target='_blank'
						rel='noopener noreferrer'
						className='underline'
					>
						Политика конфиденциальности Яндекса
					</a>
				</section>
				<section>
					<h2>Обращения</h2>
					<p>
						Оператор — {LEGAL_OPERATOR.name}. Вопросы об обработке или удалении данных
						можно направить на{' '}
						<a className='underline' href={`mailto:${LEGAL_OPERATOR.email}`}>{LEGAL_OPERATOR.email}</a>.
					</p>
					<Link href='/privacy' className='underline'>Политика обработки персональных данных</Link>
					<p>Редакция от {COOKIE_CONSENT_VERSION}.</p>
				</section>
			</div>
		</LegalPageShell>
	)
}
