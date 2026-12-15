const test = require('node:test')
const assert = require('node:assert')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const http = require('node:http')
const P = require('../src/pyq.js')
const X = require('../src/examq.js')
const Syllabus = require('../src/syllabus.js')
const { createApp } = require('../server.js')
const { makeSigner } = require('./helpers.js')

const NOW = Date.UTC(2026, 11, 16)
const base = { topic: 'tibial-shaft', univ: 'knruhs', year: 2021, paper: 'p2', kind: 'short', text: 'Write short notes on compartment syndrome of the leg.' }

test('adds a question and merges the same question asked in another exam', () => {
  const first = P.addQuestion({ pyq: [] }, base, 'u1', NOW)
  assert.strictEqual(first.merged, false)
  const second = P.addQuestion(first.db, { ...base, univ: 'ntruhs', year: 2019, text: 'write short notes on  compartment syndrome of the leg' }, 'u2', NOW)
  assert.strictEqual(second.merged, true)
  const [q] = P.visible(second.db)
  assert.strictEqual(second.db.pyq.length, 1)
  assert.deepStrictEqual(q.seen.map(s => s.univ), ['knruhs', 'ntruhs'])
  assert.ok(!('by' in q.seen[0]) && !('flags' in q), 'authors and flags are not shown')
})

test('refuses bad input, duplicates, identifiers, spam and whole papers', () => {
  const bad = patch => assert.throws(() => P.addQuestion({ pyq: [] }, { ...base, ...patch }, 'u1', NOW), e => e.status === 400)
  bad({ topic: 'nope' }); bad({ univ: 'x' }); bad({ paper: 'p9' }); bad({ kind: 'mcq' })
  bad({ year: 1980 }); bad({ year: 2027 }); bad({ year: 'abc' })
  bad({ text: 'short' }); bad({ text: 'x'.repeat(301) })
  bad({ text: 'Patient with UHID: 445566 had a tibial fracture, discuss.' })
  bad({ text: 'Earn money from home, click here for the paper' })
  const once = P.addQuestion({ pyq: [] }, base, 'u1', NOW).db
  assert.throws(() => P.addQuestion(once, base, 'u2', NOW), /already recorded/)
})

test('limits how many a person adds in an hour and hides flagged questions', () => {
  let db = { pyq: [] }
  for (let i = 0; i < 15; i++) db = P.addQuestion(db, { ...base, text: `Question number ${i} about tibial shaft fractures` }, 'u1', NOW).db
  assert.throws(() => P.addQuestion(db, { ...base, text: 'One more question about tibial nails' }, 'u1', NOW), e => e.status === 429)
  const id = db.pyq[0].id
  for (const who of ['a', 'b', 'c']) db = P.flagQuestion(db, id, who)
  assert.ok(!P.visible(db).some(q => q.id === id))
})

test('our practice questions all point to real topics', () => {
  assert.ok(X.questions.length >= 60)
  for (const q of X.questions) assert.ok(Syllabus.topics.some(t => t.id === q.topic), q.id)
  assert.strictEqual(new Set(X.questions.map(q => q.id)).size, X.questions.length)
})

test('the server stores, lists and flags questions for signed-in doctors only', async t => {
  const signer = makeSigner('client-123')
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rounds-'))
  const app = createApp({ clientId: 'client-123', getCerts: signer.getCerts, dbFile: path.join(dir, 'db.json') })
  const server = http.createServer(app)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }) })
  const url = `http://127.0.0.1:${server.address().port}`
  const call = async (method, p, cookie, body) => {
    const res = await fetch(url + p, { method, headers: { 'Content-Type': 'application/json', Cookie: cookie || '' }, body: body ? JSON.stringify(body) : undefined })
    return { status: res.status, json: await res.json().catch(() => ({})), headers: res.headers }
  }
  const login = async (sub, email) => (await call('POST', '/api/login', '', { credential: signer.mint({ sub, email }) })).headers.get('set-cookie').split(';')[0]
  const a = await login('1', 'a@gmail.com'), b = await login('2', 'b@gmail.com')

  assert.strictEqual((await call('GET', '/api/pyq')).status, 401)
  const year = new Date().getFullYear() - 1
  assert.strictEqual((await call('POST', '/api/pyq', a, { ...base, year })).status, 200)
  const again = await call('POST', '/api/pyq', b, { ...base, univ: 'muhs', year })
  assert.strictEqual(again.json.merged, true)
  const list = (await call('GET', '/api/pyq', b)).json.questions
  assert.strictEqual(list.length, 1)
  assert.strictEqual(list[0].seen.length, 2)
  assert.strictEqual((await call('POST', '/api/pyq/nope/flag', a, {})).status, 404)
  assert.strictEqual((await call('POST', '/api/pyq', a, { ...base, year, text: 'call 9876543210 for the paper' })).status, 400)
})

test('the bank accepts DNB and the Kerala, Delhi and Madhya Pradesh universities, each with a link', () => {
  const G = require('../src/guide.js')
  for (const univ of ['dnb', 'kuhs', 'delhi', 'mpmsu']) {
    const u = G.universities.find(x => x.id === univ)
    assert.ok(u && u.search.startsWith('https://www.google.com/search?q='), `${univ} search link`)
    assert.ok(!u.site || u.site.startsWith('https://'), `${univ} site`)
    assert.strictEqual(P.addQuestion({ pyq: [] }, { ...base, univ }, 'u1', NOW).merged, false)
  }
})
