const test = require('node:test')
const assert = require('node:assert')
const C = require('../src/content.js')
const Syllabus = require('../src/syllabus.js')
const { DEFAULT_CHANNELS } = require('../server.js')

const channelIds = DEFAULT_CHANNELS.map(([id]) => id)
const unique = list => new Set(list).size === list.length

test('topics have unique ids, a real room and enough study material', () => {
  assert.ok(C.topics.length >= 10)
  assert.ok(unique(C.topics.map(t => t.id)))
  for (const t of C.topics) {
    assert.ok(channelIds.includes(t.channel), `${t.id} room ${t.channel}`)
    assert.ok(t.area && t.title && t.searchTerm, t.id)
    assert.ok(t.points.length >= 3, `${t.id} points`)
    assert.ok(t.highYield && t.viva.length >= 1, `${t.id} extras`)
  }
})

test('every question points to a topic and has a valid answer', () => {
  assert.ok(unique(C.questions.map(q => q.id)))
  for (const q of C.questions) {
    assert.ok(C.topics.some(t => t.id === q.topic) || Syllabus.topics.some(t => t.id === q.topic), `${q.id} topic`)
    assert.ok(q.options.length >= 3 && unique(q.options), `${q.id} options`)
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${q.id} answer`)
    assert.ok(q.why.length > 10, `${q.id} explanation`)
  }
})

test('every topic has at least one question', () => {
  for (const t of C.topics) assert.ok(C.questionsFor(t.id).length >= 1, t.id)
})

test('builds safe search links for published reviews, case series and images', () => {
  const links = C.searchLinks({ searchTerm: 'scaphoid fracture & "union"' })
  assert.ok(links.length >= 4)
  for (const l of links) {
    assert.match(l.url, /^https:\/\/(pubmed\.ncbi\.nlm\.nih\.gov|www\.ncbi\.nlm\.nih\.gov|radiopaedia\.org|www\.youtube\.com|www\.google\.com)\//)
    assert.ok(!/[ "&]/.test(l.url.split('?')[1].replace(/^(term|q|search_query)=/, '').replace(/%26|%20|%22/g, '')))
  }
  assert.ok(links.some(l => /case%20series/i.test(l.url)))
})

test('picks a stable question of the day that rotates', () => {
  const a = C.questionOfTheDay('2026-12-14')
  assert.strictEqual(a.id, C.questionOfTheDay('2026-12-14').id)
  assert.notStrictEqual(a.id, C.questionOfTheDay('2026-12-15').id)
})

test('every syllabus topic has at least four practice questions and no question repeats', () => {
  const S = require('../src/syllabus.js')
    const few = S.topics.filter(t => !t.specialty || t.specialty === 'ortho').filter(t => C.questionsFor(t.note || t.id).length < 4).map(t => t.id)
  assert.deepEqual(few, [], 'topics with fewer than four questions')
  const stems = C.questions.map(q => q.text.toLowerCase().replace(/[^a-z0-9]/g, ''))
  assert.ok(unique(stems), 'a question stem is repeated')
  for (const q of C.questions) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length, `${q.id} answer index`)
    assert.ok(q.why && q.why.length > 5, `${q.id} explanation`)
  }
})
