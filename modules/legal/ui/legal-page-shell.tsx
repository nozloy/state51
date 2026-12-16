import type { ReactNode } from 'react'
import { PaperPoster } from '@/components/shared/paper-poster'
import { LegalDocLinks } from './legal-doc-links'

interface LegalPageShellProps {
	title: string
	description: string
	children: ReactNode
}

export function LegalPageShell({ title, description, children }: LegalPageShellProps) {
	return (
		<main className='mx-auto flex min-h-dvh max-w-2xl flex-col gap-5 px-4 py-8'>
			<header className='flex flex-col gap-3'>
				<h1 className='font-oswald text-3xl font-bold'>{title}</h1>
				<p>{description}</p>
				<LegalDocLinks className='text-sm' />
			</header>
			<PaperPoster className='flex flex-col gap-5 leading-relaxed [&_h2]:font-oswald [&_h2]:text-xl [&_section]:flex [&_section]:flex-col [&_section]:gap-2'>
				{children}
			</PaperPoster>
		</main>
	)
}
