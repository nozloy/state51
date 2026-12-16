import { LEGAL_OPERATOR as operator, SALON_HOURS } from '../content'

export function OperatorDetails() {
	return (
		<div className='flex flex-col gap-2 text-sm leading-relaxed'>
			<p className='font-bold'>{operator.name}</p>
			<p>ИНН {operator.inn} · ОГРНИП {operator.ogrnip}</p>
			<p>Дата регистрации {operator.registeredOn}. Регистрирующий орган — {operator.registrar}.</p>
			<address className='flex flex-col gap-1 not-italic'>
				<p>{operator.address}</p>
				<p>
					<a className='inline-block underline' href={operator.tel}>{operator.phone}</a>
					{' · '}
					<a className='inline-block underline' href={`mailto:${operator.email}`}>{operator.email}</a>
				</p>
			</address>
			<p>{SALON_HOURS || 'Уточните часы работы по телефону перед визитом.'}</p>
		</div>
	)
}
