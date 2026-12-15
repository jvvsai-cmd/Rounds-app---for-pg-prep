const test = require('node:test')
const assert = require('node:assert')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const http = require('node:http')
const { screen, makeLimiter } = require('../src/moderation.js')
const { createApp } = require('../server.js')
const { makeSigner } = require('./helpers.js')

test('lets ordinary clinical text through', () => {
  for (const ok of [
    'Which classification do you use for a Vancouver B2 fracture?',
    'Anyone has a good source for Schatzker II fixation? https://www.orthobullets.com/trauma/1040',
    'Breast cancer metastasis to the femur: lytic or sclerotic?',
    'ASSESS the child first. Then splint.',
    'Scunthorpe and the classic Class 3 injury.'
  ]) assert.strictEqual(screen(ok), null, ok)
})

test('blocks abuse, scams, shorteners, link floods and shouting', () => {
  assert.ok(screen('you are a bastard'))
  assert.ok(screen('tu chutiya hai'))
  assert.ok(screen('Earn money from home, join now'))
  assert.ok(screen('NEET PG leaked paper available, dm me'))
  assert.ok(screen('see https://bit.ly/abc123'))
  assert.ok(screen('a https://a.com/1 b https://b.com/2 c https://c.com/3'))
  assert.ok(screen('aaaaaaaaaaaaaaaa'))
  assert.ok(screen('buy buy buy buy buy buy'))
  assert.ok(screen('THIS IS THE BEST COURSE YOU WILL EVER SEE IN YOUR LIFE'))
})

test('limits how fast one account can post', () => {
  const ok = makeLimiter(3, 1000)
  assert.deepStrictEqual([1, 2, 3, 4].map(n => ok('a', 100 + n)), [true, true, true, false])
  assert.strictEqual(ok('b', 105), true)
  assert.strictEqual(ok('a', 2000), true)
})

test('the server refuses spam in rooms, cases and library notes but leaves private chats alone', async t => {
  const signer = makeSigner('client-123')
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rounds-'))
  const app = createApp({ clientId: 'client-123', getCerts: signer.getCerts, dbFile: path.join(dir, 'db.json') })
  const server = http.createServer(app)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }) })
  const base = `http://127.0.0.1:${server.address().port}`
  const call = async (method, url, cookie, body) => {
    const res = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', Cookie: cookie || '' }, body: body ? JSON.stringify(body) : undefined })
    return { status: res.status, json: await res.json().catch(() => ({})), headers: res.headers }
  }
  const login = async (sub, email) => {
    const res = await call('POST', '/api/login', '', { credential: signer.mint({ sub, email }) })
    return res.headers.get('set-cookie').split(';')[0]
  }
  const a = await login('1', 'asha@gmail.com')
  const b = await login('2', 'ben@gmail.com')

  const bad = await call('POST', '/api/chats/general/messages', a, { text: 'Earn money fast, click here' })
  assert.strictEqual(bad.status, 400)
  assert.ok((await call('POST', '/api/chats/general/messages', a, { text: 'Clinical question about Ponseti casting' })).status === 200)

  const dm = (await call('POST', '/api/dm', b, { userId: '1' })).json.id
  assert.strictEqual((await call('POST', `/api/chats/${dm}/messages`, b, { text: 'click here' })).status, 200)

  const note = await call('POST', '/api/resources', a, { kind: 'reference', title: 'Great notes', url: 'https://example.org/notes', note: 'earn money with this' })
  assert.strictEqual(note.status, 400)
  const kase = await call('POST', '/api/cases', a, { kind: 'case', title: 'Interesting fracture', summary: 'Casino and betting site link here for details please' })
  assert.strictEqual(kase.status, 400)

  let last
  for (let i = 0; i < 12; i++) last = await call('POST', '/api/chats/general/messages', b, { text: `question number ${i} about plating` })
  assert.strictEqual(last.status, 429)
})

test('rooms refuse phone numbers and record numbers but allow dates', async t => {
  const signer = makeSigner('client-123')
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rounds-'))
  const app = createApp({ clientId: 'client-123', getCerts: signer.getCerts, dbFile: path.join(dir, 'db.json') })
  const server = http.createServer(app)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }) })
  const base = `http://127.0.0.1:${server.address().port}`
  const login = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential: signer.mint({ sub: '1', email: 'asha@gmail.com' }) }) })
  const cookie = login.headers.get('set-cookie').split(';')[0]
  const post = async text => (await fetch(base + '/api/chats/general/messages', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify({ text }) })).status
  assert.strictEqual(await post('Patient called on 9876543210'), 400)
  assert.strictEqual(await post('UHID: 445566 has a malunion'), 400)
  assert.strictEqual(await post('Exam is on 12/01/2027, plan the revision'), 200)
})
