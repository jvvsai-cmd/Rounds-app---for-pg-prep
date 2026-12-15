const test = require('node:test')
const assert = require('node:assert')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const http = require('node:http')
const { createApp } = require('../server.js')
const { makeSigner } = require('./helpers.js')

const CLIENT = 'client-123'
const signer = makeSigner(CLIENT)

async function start(t, options = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rounds-'))
  const app = createApp({ clientId: CLIENT, getCerts: signer.getCerts, dbFile: path.join(dir, 'db.json'), ...options })
  const server = http.createServer(app)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }) })
  const base = `http://127.0.0.1:${server.address().port}`

  async function call(method, url, { body, cookie, headers } = {}) {
    const res = await fetch(base + url, {
      method,
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(cookie ? { Cookie: cookie } : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined
    })
    const text = await res.text()
    let json = null
    try { json = JSON.parse(text) } catch { /* not JSON */ }
    return { status: res.status, json, text, setCookie: res.headers.get('set-cookie'), headers: res.headers }
  }

  async function signIn(sub, email, name) {
    const res = await call('POST', '/api/login', { body: { credential: signer.mint({ sub, email, name }) } })
    assert.strictEqual(res.status, 200)
    return res.setCookie.split(';')[0]
  }

  return { call, signIn, dbFile: path.join(dir, 'db.json') }
}

test('refuses bad sign-ins and sets a protected cookie for good ones', async t => {
  const { call } = await start(t)
  assert.strictEqual((await call('GET', '/api/me')).status, 401)
  const bad = await call('POST', '/api/login', { body: { credential: 'junk' } })
  assert.strictEqual(bad.status, 401)
  const ok = await call('POST', '/api/login', { body: { credential: signer.mint() } })
  assert.strictEqual(ok.status, 200)
  assert.match(ok.setCookie, /HttpOnly/)
  assert.match(ok.setCookie, /SameSite=Lax/)
  const me = await call('GET', '/api/me', { cookie: ok.setCookie.split(';')[0] })
  assert.strictEqual(me.json.user.email, 'a@gmail.com')
})

test('reports when Google sign-in is not set up', async t => {
  const { call } = await start(t, { clientId: '' })
  assert.strictEqual((await call('GET', '/api/config')).json.clientId, '')
  assert.strictEqual((await call('POST', '/api/login', { body: { credential: signer.mint() } })).status, 503)
})

test('colleagues find each other by Gmail or phone and chat privately', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'asha@gmail.com', 'Asha')
  const b = await signIn('2', 'ben@gmail.com', 'Ben')
  const c = await signIn('3', 'cy@gmail.com', 'Cy')
  const saved = await call('PUT', '/api/me', { cookie: a, body: { phone: '+91 98765 43210', dept: 'ED' } })
  assert.strictEqual(saved.json.user.phone, '+919876543210')
  assert.strictEqual((await call('PUT', '/api/me', { cookie: a, body: { phone: 'abc' } })).status, 400)

  const byMail = await call('GET', '/api/users?q=asha@gmail', { cookie: b })
  const byPhone = await call('GET', '/api/users?q=9876543210', { cookie: b })
  assert.deepStrictEqual([byMail.json[0].id, byPhone.json[0].id], ['1', '1'])

  const dm = (await call('POST', '/api/dm', { cookie: b, body: { userId: '1' } })).json.id
  assert.strictEqual((await call('POST', `/api/chats/${dm}/messages`, { cookie: b, body: { text: ' hi Asha ' } })).status, 200)
  const seenByA = (await call('GET', '/api/chats', { cookie: a })).json
  const chat = seenByA.chats.find(x => x.id === dm)
  assert.strictEqual(chat.messages[0].text, 'hi Asha')
  assert.strictEqual(seenByA.people['2'].name, 'Ben')

  assert.strictEqual((await call('POST', `/api/chats/${dm}/messages`, { cookie: c, body: { text: 'let me in' } })).status, 403)
  assert.ok(!(await call('GET', '/api/chats', { cookie: c })).json.chats.some(x => x.id === dm))
})

test('chats work when account ids contain special characters', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('dev-a@gmail.com', 'a@gmail.com', 'A')
  await signIn('dev-b@gmail.com', 'b@gmail.com', 'B')
  const id = (await call('POST', '/api/dm', { cookie: a, body: { userId: 'dev-b@gmail.com' } })).json.id
  const sent = await call('POST', `/api/chats/${encodeURIComponent(id)}/messages`, { cookie: a, body: { text: 'hello' } })
  assert.strictEqual(sent.status, 200)
  assert.strictEqual((await call('POST', '/api/chats/%E0%A4%A/messages', { cookie: a, body: { text: 'x' } })).status, 400)
})

test('rejects empty and oversized messages, and chats with yourself', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'asha@gmail.com', 'Asha')
  assert.strictEqual((await call('POST', '/api/chats/general/messages', { cookie: a, body: { text: '  ' } })).status, 400)
  assert.strictEqual((await call('POST', '/api/chats/general/messages', { cookie: a, body: { text: 'x'.repeat(1001) } })).status, 400)
  assert.strictEqual((await call('POST', '/api/dm', { cookie: a, body: { userId: '1' } })).status, 400)
  assert.strictEqual((await call('POST', '/api/dm', { cookie: a, body: { userId: 'nobody' } })).status, 404)
})

test('new accounts join #general and can leave and rejoin a channel', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'asha@gmail.com', 'Asha')
  const joined = id => call('GET', '/api/chats', { cookie: a }).then(r => r.json.channels.find(c => c.id === id).joined)
  assert.strictEqual(await joined('general'), true)
  assert.strictEqual(await joined('trauma'), false)
  await call('POST', '/api/channels/trauma/join', { cookie: a, body: {} })
  assert.strictEqual(await joined('trauma'), true)
  await call('POST', '/api/channels/trauma/join', { cookie: a, body: {} })
  assert.strictEqual(await joined('trauma'), false)
})

test('signing out ends the session', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'asha@gmail.com', 'Asha')
  await call('POST', '/api/logout', { cookie: a, body: {} })
  assert.strictEqual((await call('GET', '/api/me', { cookie: a })).status, 401)
})

test('refuses cross-site and non-JSON writes', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'asha@gmail.com', 'Asha')
  const cross = await call('POST', '/api/chats/general/messages', { cookie: a, body: { text: 'hi' }, headers: { Origin: 'https://evil.example' } })
  assert.strictEqual(cross.status, 403)
  const form = await call('POST', '/api/chats/general/messages', { cookie: a, headers: { 'Content-Type': 'text/plain' } })
  assert.strictEqual(form.status, 415)
})

test('serves the website but not server code, data or settings', async t => {
  const { call } = await start(t)
  const page = await call('GET', '/')
  assert.strictEqual(page.status, 200)
  assert.match(page.headers.get('content-security-policy'), /default-src 'self'/)
  for (const url of ['/server.js', '/src/google.js', '/src/accounts.js', '/data/db.json', '/config.json', '/../server.js']) {
    assert.strictEqual((await call('GET', url)).status, 404, url)
  }
})

test('shares, votes, saves and reports resources', async t => {
  const { call, signIn } = await start(t)
  const [a, b, c, d] = await Promise.all([1, 2, 3, 4].map(n => signIn(String(n), `u${n}@gmail.com`, `U${n}`)))
  const post = (cookie, body) => call('POST', '/api/resources', { cookie, body })
  const mine = { title: 'Ortho notes channel', url: 'https://example.com/ortho?utm_source=x', kind: 'telegram', area: 'Orthopaedics', audience: ['PG'] }

  const added = await post(a, mine)
  assert.strictEqual(added.status, 200)
  const id = added.json.resource.id
  assert.strictEqual(added.json.resource.url, 'https://example.com/ortho')
  assert.strictEqual((await post(b, mine)).status, 400)
  assert.strictEqual((await post(a, { ...mine, url: 'http://example.com/x' })).status, 400)
  assert.strictEqual((await post(a, { ...mine, url: 'https://example.com/e', kind: 'event' })).status, 400)

  const action = (cookie, rid, what) => call('POST', `/api/resources/${rid}/${what}`, { cookie, body: {} })
  await action(b, id, 'vote')
  await action(b, 'c-pubmed', 'save')
  const lib = (await call('GET', '/api/library', { cookie: b })).json
  assert.strictEqual(lib.votes[id], 1)
  assert.deepStrictEqual(lib.mine.voted, [id])
  assert.deepStrictEqual(lib.mine.saved, ['c-pubmed'])
  assert.strictEqual(lib.people[a.split('=')[0] && '1'].name, 'U1')
  assert.strictEqual((await action(b, 'nope', 'vote')).status, 404)

  for (const who of [b, c, d]) await action(who, id, 'flag')
  assert.strictEqual((await call('GET', '/api/library', { cookie: a })).json.community.length, 0)
})

test('cases and dilemmas are shared, start with teaching examples and refuse identifiers', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'a@gmail.com', 'A')
  const b = await signIn('2', 'b@gmail.com', 'B')
  const seeded = (await call('GET', '/api/cases', { cookie: a })).json
  assert.ok(seeded.cases.length >= 3)
  assert.strictEqual(seeded.people.rounds.name, 'Rounds team')

  const body = { kind: 'case', area: 'Trauma', title: 'Distal radius in an older woman', summary: 'Woman in her 70s, dorsally displaced fracture. Cast or plate?' }
  assert.strictEqual((await call('POST', '/api/cases', { cookie: a, body: { ...body, summary: 'MRN 123456 fell' } })).status, 400)
  const id = (await call('POST', '/api/cases', { cookie: a, body })).json.id
  assert.strictEqual((await call('POST', `/api/cases/${id}/comments`, { cookie: b, body: { text: 'Depends on function.' } })).status, 200)
  assert.strictEqual((await call('POST', `/api/cases/${id}/comments`, { cookie: b, body: { text: 'ring 9876543210' } })).status, 400)
  assert.strictEqual((await call('POST', '/api/cases/zzz/comments', { cookie: b, body: { text: 'hi there' } })).status, 404)
  const first = (await call('GET', '/api/cases', { cookie: b })).json.cases[0]
  assert.strictEqual(first.id, id)
  assert.strictEqual(first.comments[0].text, 'Depends on function.')
})

test('chat messages can carry a safe link, and unread state is remembered', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'a@gmail.com', 'A')
  const b = await signIn('2', 'b@gmail.com', 'B')
  const dm = (await call('POST', '/api/dm', { cookie: a, body: { userId: '2' } })).json.id
  const send = body => call('POST', `/api/chats/${dm}/messages`, { cookie: a, body })
  assert.strictEqual((await send({ text: '', link: { title: 'Scaphoid notes', url: '#/learn/scaphoid' } })).status, 200)
  assert.strictEqual((await send({ text: 'see this', link: { title: 'Site', url: 'https://example.com/a' } })).status, 200)
  assert.strictEqual((await send({ text: 'x', link: { title: 'Bad link', url: 'javascript:alert(1)' } })).status, 400)
  assert.strictEqual((await send({ text: '' })).status, 400)

  const before = (await call('GET', '/api/chats', { cookie: b })).json
  assert.strictEqual(before.chats.find(c => c.id === dm).messages[0].link.url, '#/learn/scaphoid')
  assert.strictEqual(before.reads[dm], undefined)
  assert.strictEqual((await call('POST', `/api/chats/${dm}/read`, { cookie: b, body: {} })).status, 200)
  assert.ok((await call('GET', '/api/chats', { cookie: b })).json.reads[dm] > 0)
  assert.strictEqual((await call('POST', `/api/chats/${dm}/read`, { cookie: await signIn('3', 'c@gmail.com', 'C'), body: {} })).status, 403)
})

test('profile keeps the training stage and hides the system account from search', async t => {
  const { call, signIn } = await start(t)
  const a = await signIn('1', 'a@gmail.com', 'A')
  const saved = await call('PUT', '/api/me', { cookie: a, body: { stage: 'PG', dept: 'Orthopaedics' } })
  assert.strictEqual(saved.json.user.stage, 'PG')
  assert.strictEqual((await call('GET', '/api/users?q=rounds', { cookie: a })).json.length, 0)
})

test('readers can report a broken video or wrong content, once each', async t => {
  const { call, signIn, dbFile } = await start(t)
  const a = await signIn('1', 'a@gmail.com', 'A')
  const report = (body, cookie = a) => call('POST', '/api/reports', { cookie, body })
  assert.strictEqual((await report({ kind: 'video', id: 'Jv26T_vTC88', message: 'Video unavailable' })).status, 200)
  assert.strictEqual((await report({ kind: 'video', id: 'Jv26T_vTC88', message: 'Still broken' })).status, 200)
  assert.strictEqual((await report({ kind: 'bogus', id: 'x' })).status, 400)
  assert.strictEqual((await report({ kind: 'topic', id: '' })).status, 400)
  assert.strictEqual((await report({ kind: 'topic', id: 'ankle-fractures', message: 'x'.repeat(301) })).status, 400)
  assert.strictEqual((await call('POST', '/api/reports', { body: { kind: 'video', id: 'a' } })).status, 401)
  const stored = JSON.parse(fs.readFileSync(dbFile, 'utf8')).reports
  assert.strictEqual(stored.length, 1)
  assert.strictEqual(stored[0].kind, 'video')
  assert.strictEqual(stored[0].by, '1')
})
