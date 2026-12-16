import { LegalDocLinks } from '@/modules/legal/ui/legal-doc-links'
import { OperatorDetails } from '@/modules/legal/ui/operator-details'

export function Footer() {
	return (
		<footer id='contacts' className='mx-auto flex max-w-2xl flex-col items-center gap-4 text-center'>
			<h2 className='font-oswald text-2xl font-bold uppercase'>Барбершоп «Штат 51»</h2>
			<OperatorDetails />
			<LegalDocLinks className='justify-center text-sm' useShortLabels />
		</footer>
	)
}
