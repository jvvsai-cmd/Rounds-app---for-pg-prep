const test = require('node:test')
const assert = require('node:assert')
const C = require('../src/community.js')
const Library = require('../src/library.js')

const db = () => ({ users: { u1: { id: 'u1', saved: [] }, u2: { id: 'u2', saved: [] } }, resources: [], votes: {}, flags: {}, cases: [] })
const good = { title: 'Fracture notes', url: 'https://example.com/notes', kind: 'telegram', area: 'Orthopaedics', audience: ['PG'], note: 'Daily posts' }

test('accepts a good resource and tidies its web address', () => {
  const { resource } = C.addResource(db(), { ...good, url: 'https://Example.com/notes?utm_source=x&id=4' }, 'u1', 1000)
  assert.strictEqual(resource.url, 'https://example.com/notes?id=4')
  assert.deepStrictEqual(resource.audience, ['PG'])
  assert.strictEqual(resource.addedBy, 'u1')
})

test('refuses unsafe, incomplete or unknown resources', () => {
  const bad = patch => () => C.addResource(db(), { ...good, ...patch }, 'u1', 1)
  assert.throws(bad({ url: 'http://example.com' }), /https/)
  assert.throws(bad({ url: 'javascript:alert(1)' }), /https/)
  assert.throws(bad({ url: 'https://user:pw@example.com/' }), /https/)
  assert.throws(bad({ url: 'https://localhost/' }), /https/)
  assert.throws(bad({ title: 'x' }), /Title/)
  assert.throws(bad({ kind: 'weapon' }), /type/i)
  assert.throws(bad({ kind: 'event' }), /date/i)
  assert.throws(bad({ kind: 'event', date: '31-12-2026' }), /date/i)
})

test('keeps an event date and defaults levels to everyone', () => {
  const { resource } = C.addResource(db(), { ...good, kind: 'event', date: '2026-12-20', audience: [] }, 'u1', 1)
  assert.strictEqual(resource.date, '2026-12-20')
  assert.deepStrictEqual(resource.audience, C.AUDIENCES)
})

test('refuses a link that is already shared or already in the curated library', () => {
  const first = C.addResource(db(), good, 'u1', 1)
  assert.throws(() => C.addResource(first.db, { ...good, url: 'https://www.example.com/notes/' }, 'u2', 2), /already/)
  const curated = Library.resources.find(r => r.url)
  assert.throws(() => C.addResource(db(), { ...good, url: curated.url }, 'u1', 1), /already/)
})

test('stops one person adding more than 10 resources in an hour', () => {
  let state = db()
  for (let i = 0; i < 10; i++) state = C.addResource(state, { ...good, url: `https://example.com/${i}` }, 'u1', 1000 + i).db
  assert.throws(() => C.addResource(state, { ...good, url: 'https://example.com/x' }, 'u1', 2000), error => error.status === 429)
  assert.doesNotThrow(() => C.addResource(state, { ...good, url: 'https://example.com/y' }, 'u2', 2000))
})

test('votes and saves toggle without changing the old state', () => {
  const before = db()
  const voted = C.toggleVote(before, 'r1', 'u1')
  assert.deepStrictEqual(voted.votes.r1, ['u1'])
  assert.deepStrictEqual(C.toggleVote(voted, 'r1', 'u1').votes.r1, [])
  const saved = C.toggleSave(before, 'r1', 'u1')
  assert.deepStrictEqual(saved.users.u1.saved, ['r1'])
  assert.deepStrictEqual(before.users.u1.saved, [])
})

test('hides a community resource after three different people report it', () => {
  let state = C.addResource(db(), good, 'u1', 1)
  const id = state.resource.id
  state = state.db
  for (const who of ['a', 'b', 'a', 'c']) state = C.flagResource(state, id, who)
  assert.strictEqual(C.visibleResources(state).length, 0)
  assert.strictEqual(C.visibleResources(C.flagResource(C.addResource(db(), good, 'u1', 1).db, 'x', 'a')).length, 1)
})

test('accepts a case and refuses patient identifiers', () => {
  const input = { kind: 'case', area: 'Trauma', title: 'Tibia pain', summary: 'Man in his 30s with pain after nailing.' }
  const { db: next, item } = C.addCase(db(), input, 'u1', 5)
  assert.strictEqual(next.cases[0].id, item.id)
  assert.throws(() => C.addCase(db(), { ...input, summary: 'Patient MRN 12345 has pain.' }, 'u1', 5), /record number/)
  assert.throws(() => C.addCase(db(), { ...input, kind: 'party' }, 'u1', 5), /type/i)
})

test('adds a comment to a case and refuses identifiers in it', () => {
  const start = C.addCase(db(), { kind: 'dilemma', area: 'Careers', title: 'UK or US route', summary: 'Which route suits an Indian PG?' }, 'u1', 5)
  const next = C.addCaseComment(start.db, start.item.id, ' Try both ', 'u2', 6)
  assert.strictEqual(next.cases[0].comments[0].text, 'Try both')
  assert.throws(() => C.addCaseComment(start.db, start.item.id, 'call 9876543210', 'u2', 6), /phone/)
})

test('accepts safe message links only', () => {
  assert.deepStrictEqual(C.cleanLink({ title: ' Scaphoid ', url: '#/learn/scaphoid' }), { title: 'Scaphoid', url: '#/learn/scaphoid' })
  assert.deepStrictEqual(C.cleanLink({ title: 'Clubfoot', url: '#/video/Jv26T_vTC88' }), { title: 'Clubfoot', url: '#/video/Jv26T_vTC88' })
  assert.strictEqual(C.cleanLink(null), null)
  assert.strictEqual(C.cleanLink({ title: 'Site', url: 'https://example.com/a' }).url, 'https://example.com/a')
  for (const url of ['http://example.com', 'javascript:alert(1)', '#/learn/../x', '#/other/x', '//evil.com']) {
    assert.throws(() => C.cleanLink({ title: 'x link', url }), /link/i, url)
  }
})
