const YCLIENTS_ORIGIN = 'https://n796028.yclients.ru'

export const BOOKING_URL = `${YCLIENTS_ORIGIN}/company/746811/personal/select-services?o=`
export const YCLIENTS_PROFILE_URL = `${YCLIENTS_ORIGIN}/profile`
export type BookingServiceId = `s${number}`

export function getBookingUrl(id?: BookingServiceId): string {
	return id && /^s[1-9]\d*$/.test(id) ? BOOKING_URL + id : BOOKING_URL
}
