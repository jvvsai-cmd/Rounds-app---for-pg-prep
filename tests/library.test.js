const test = require('node:test')
const assert = require('node:assert')
const Library = require('../src/library.js')
const { KINDS, AUDIENCES } = require('../src/community.js')

test('curated resources are unique, safe and fully described', () => {
  const ids = Library.resources.map(r => r.id)
  assert.strictEqual(new Set(ids).size, ids.length)
  assert.ok(Library.resources.length >= 25)
  for (const r of Library.resources) {
    assert.match(r.id, /^c-[a-z0-9-]+$/)
    assert.ok(KINDS.includes(r.kind), `${r.id} kind`)
    assert.ok(r.title.length >= 3 && r.note.length > 10 && r.area, `${r.id} text`)
    assert.ok(r.audience.length && r.audience.every(a => AUDIENCES.includes(a)), `${r.id} audience`)
    if (r.url) assert.match(r.url, /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\//, `${r.id} url`)
    else assert.strictEqual(r.kind, 'book', `${r.id} only books may have no link`)
  }
})

test('every kind used by the library has a label', () => {
  for (const kind of KINDS) assert.ok(Library.kindLabels[kind], kind)
})

test('career pathways have steps and honest advice to check official sources', () => {
  assert.ok(Library.pathways.length >= 4)
  for (const p of Library.pathways) {
    assert.ok(p.title && p.steps.length >= 4, p.id)
    assert.ok(p.links.every(id => Library.resources.some(r => r.id === id)), `${p.id} links`)
  }
  assert.match(Library.pathwayNote, /official/i)
})
