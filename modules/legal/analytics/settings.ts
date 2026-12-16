export const CONSENT_VALID_DAYS = 180

export function parseCounterId(raw: string | undefined): string | null {
	const id = raw?.trim()
	return id && /^[1-9]\d{0,14}$/.test(id) ? id : null
}

export const METRICA_ID = parseCounterId(process.env.NEXT_PUBLIC_YANDEX_METRICA_ID)
