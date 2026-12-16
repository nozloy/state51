import { CONSENT_VALID_DAYS } from '../analytics/settings'
import { LEGAL_DOC_VERSION, LEGAL_OPERATOR } from '../content'
import { CookieSettingsTrigger } from './cookie-settings-trigger'
import { LegalPageShell } from './legal-page-shell'

export function AnalyticsConsent() {
	return (
		<LegalPageShell
			title='Согласие на обработку данных для веб-аналитики'
			description='Открытие страницы не означает согласия. Выбор добровольный и не влияет на возможность записаться.'
		>
			<section>
				<h2>Что означает кнопка «Разрешить аналитику»</h2>
				<p>
					Я разрешаю оператору {LEGAL_OPERATOR.name}, ИНН {LEGAL_OPERATOR.inn},
					по адресу {LEGAL_OPERATOR.address} обрабатывать сведения о моих
					посещениях для подсчёта просмотров главной страницы сайта.
				</p>
				<p>
					Согласие охватывает автоматизированный сбор и передачу в сервис
					Яндекс Метрика (ООО «ЯНДЕКС») адреса главной страницы, номера счётчика,
					IP-адреса и технических сведений браузера, использование этих данных
					для статистики, а также запись, хранение и удаление моего выбора в браузере.
					Согласие не распространяется на рекламу и передачу данных записи в барбершоп.
				</p>
			</section>
			<section>
				<h2>Срок и отзыв</h2>
				<p>
					Разрешение действует до отзыва, смены редакции или счётчика,
					но не дольше {CONSENT_VALID_DAYS} дней. Вы можете отозвать его в настройках
					этого браузера. Для обращений по ранее переданным данным напишите на{' '}
					<a className='underline' href={`mailto:${LEGAL_OPERATOR.email}`}>{LEGAL_OPERATOR.email}</a>.
				</p>
				<CookieSettingsTrigger />
			</section>
			<p className='text-sm'>Редакция от {LEGAL_DOC_VERSION}.</p>
		</LegalPageShell>
	)
}
