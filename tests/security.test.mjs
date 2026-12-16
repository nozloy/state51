import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'node:net'
import test from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'

const removedRoutes = [
	['GET', '/admin'],
	['POST', '/api/auth/login'],
	['POST', '/api/yclients/auth'],
	['GET', '/api/yclients/token'],
	['GET', '/api/yclients/clients'],
	['POST', '/api/yclients/clients/add'],
	['GET', '/api/yclients/loyality/cards'],
	['POST', '/api/yclients/loyality/add'],
	['POST', '/api/yclients/webhook/visit'],
]

async function startStandalone(t) {
	const host = '127.0.0.1'
	const listener = createServer()
	listener.listen(0, host)
	await once(listener, 'listening')
	const { port } = listener.address()
	await new Promise(resolve => listener.close(resolve))

	const child = spawn(process.execPath, ['.next/standalone/server.js'], {
		env: {
			NODE_ENV: 'production',
			NEXT_TELEMETRY_DISABLED: '1',
			HOSTNAME: host,
			PORT: String(port),
			YC_USER_TOKEN: 'unused-test-user-token',
			YC_PARTNER_TOKEN: 'unused-test-partner-token',
			YC_COMPANY_ID: '1',
			YC_GROUP_ID: '2',
			YC_ADMIN_LOGIN: 'unused-test-login',
			YC_ADMIN_PASSWORD: 'unused-test-password',
		},
		stdio: ['ignore', 'ignore', 'inherit'],
	})
	t.after(() => { child.kill('SIGTERM') })

	const request = (path, method = 'GET') => fetch('http://' + host + ':' + port + path, {
		method,
		redirect: 'manual',
		signal: AbortSignal.timeout(4000),
	})
	for (let attempt = 0; attempt < 100; attempt++) {
		assert.equal(child.exitCode, null, 'Standalone server stopped before readiness')
		const response = await request('/api/health').catch(() => null)
		if (response) {
			assert.equal(response.status, 200)
			assert.deepEqual(await response.json(), { status: 'ok' })
			return request
		}
		await delay(100)
	}
	assert.fail('Standalone server did not start')
}

test('browser scripts contain no legacy CRM calls or session reads', async () => {
	const root = '.next/static/chunks'
	const scripts = (await readdir(root, { recursive: true })).filter(name => name.endsWith('.js'))
	assert.ok(scripts.length > 0)
	let hasCleanup = false
	for (const file of scripts) {
		const script = await readFile(join(root, file), 'utf8')
		assert.doesNotMatch(script, /\/api\/(?:yclients|auth\/login)|api\.yclients\.|YC_(?:USER|PARTNER)_TOKEN|YC_ADMIN_|webvisor:|mc\.yandex\.ru\/metrika\/tag\.js/i, file)
		assert.doesNotMatch(script, /(?:getItem|setItem)\(["']yclients_user["']/, file)
		if (/removeItem\(["']yclients_user["']\)/.test(script)) hasCleanup = true
	}
	assert.ok(hasCleanup, 'Old profile must be removed when the site loads')
})

test('production build with legacy YCLIENTS variables', async t => {
	const manifest = JSON.parse(await readFile('.next/server/app-paths-manifest.json', 'utf8'))
	assert.deepEqual(Object.keys(manifest).filter(path => path.startsWith('/api/')), ['/api/health/route'])
	const request = await startStandalone(t)

	await t.test('old admin, authentication, CRM and rewards endpoints are gone', async () => {
		for (const [method, path] of removedRoutes) {
			const response = await request(path, method)
			assert.equal(response.status, 404, method + ' ' + path)
			assert.doesNotMatch(await response.text(), /unused-test-/)
		}
	})

	await t.test('old invitations discard all parameters', async () => {
		const response = await request('/register?referral=test-referral&phone=test-phone')
		assert.equal(response.status, 303)
		assert.equal(response.headers.get('location'), '/invite-friend-info')
		assert.match(response.headers.get('cache-control'), /no-store/)
		assert.equal(response.headers.get('referrer-policy'), 'no-referrer')
		assert.equal(await response.text(), '')
	})

	await t.test('public pages do not collect credentials or promise rewards', async () => {
		for (const path of ['/', '/profile', '/invite-friend-info', '/privacy', '/cookies', '/personal-data-consent']) {
			const response = await request(path)
			assert.equal(response.status, 200, path)
			assert.equal(response.headers.get('referrer-policy'), 'no-referrer')
			assert.equal(response.headers.get('x-frame-options'), 'DENY')
			assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/)
			const html = await response.text()
			assert.doesNotMatch(html, /unused-test-|<form\b|type="password"|\/api\/(?:auth|yclients)|\?referral=|Бонусы начислены|\.ru\.ru/i, path)
			if (path !== '/') assert.doesNotMatch(html, /600\s*₽/, path)
			if (path === '/invite-friend-info') assert.match(html, /временно приостановлены/)
			if (path === '/profile') assert.match(html, /href="https:\/\/n796028\.yclients\.ru\/profile"/)
			for (const [link, href] of html.matchAll(/<a\b[^>]*href="([^"]*yclients[^"]*)"[^>]*>/gi)) {
				assert.match(link, /rel="noopener noreferrer"/)
				assert.match(href, /^https:\/\/n796028\.yclients\.ru\/(?:profile|company\/746811\/personal\/select-services\?o=(?:s[1-9]\d*)?)$/)
			}
		}
	})
})
