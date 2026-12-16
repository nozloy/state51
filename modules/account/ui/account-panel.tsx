import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { PaperPoster } from '@/components/shared/paper-poster'
import { LegalDocLinks } from '@/modules/legal/ui/legal-doc-links'

interface AccountPanelProps {
	title: string
	children: ReactNode
}

export function AccountPanel({ title, children }: AccountPanelProps) {
	return (
		<main className='mx-auto flex max-w-xl flex-col gap-5 px-4 py-8'>
			<Link href='/' className='flex w-fit items-center gap-2 font-bold'>
				<ArrowLeft aria-hidden='true' /> На главную
			</Link>
			<PaperPoster className='flex flex-col gap-5'>
				<p className='font-oswald uppercase tracking-wider text-primary'>Барбершоп «Штат 51»</p>
				<h1 className='font-oswald text-4xl font-bold uppercase'>{title}</h1>
				{children}
			</PaperPoster>
			<LegalDocLinks className='text-sm' />
		</main>
	)
}
