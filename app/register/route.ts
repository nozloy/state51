// A relative, fixed destination drops personal data in old invitation URLs.
export function GET() {
	return new Response(null, {
		status: 303,
		headers: {
			Location: '/invite-friend-info',
			'Cache-Control': 'private, no-store',
			'Referrer-Policy': 'no-referrer',
		},
	})
}
