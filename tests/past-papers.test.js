const test = require('node:test')
const assert = require('node:assert')
const { papers } = require('../src/past-papers.js')
const S = require('../src/syllabus.js')

test('past papers have unique ids, newest first, and point at orthopaedic topics', () => {
  assert.strictEqual(new Set(papers.map(p => p.id)).size, papers.length)
  const years = papers.map(p => p.year || 0)
  assert.deepStrictEqual(years, [...years].sort((a, b) => b - a))
  const topics = new Set(S.topics.map(t => t.id))
  for (const p of papers) {
    assert.ok(['ntruhs', 'knruhs', ''].includes(p.univ), p.id)
    assert.ok(p.questions.length >= 1 && p.questions.length <= 10, p.id)
    for (const [topic, text] of p.questions) {
      assert.ok(topics.has(topic), `${p.id} topic ${topic}`)
      assert.ok(text.length >= 3, `${p.id} text`)
    }
  }
})

test('every question asked in Paper III is reachable from the Paper III filter', () => {
  const p3 = require('../src/guide.js').paperMap.find(p => p.id === 'p3')
  const byId = new Map(S.topics.map(t => [t.id, t]))
  // Joint replacement itself belongs to Paper IV even when an old Paper III asked about it.
  const missing = papers.flatMap(p => p.questions.map(q => byId.get(q[0])))
    .filter(t => t.subject !== 'arthroplasty' && !p3.subjects.includes(t.subject) && !p3.topics.includes(t.id))
  assert.deepStrictEqual(missing.map(t => t.id), [])
})
