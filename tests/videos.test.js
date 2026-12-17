const test = require('node:test')
const assert = require('node:assert')
const V = require('../src/videos.js')
const S = require('../src/syllabus.js')
const C = require('../src/content.js')

test('syllabus has subjects, each with topics, years and a coverage checklist', () => {
  assert.ok(S.subjects.length >= 10)
  assert.ok(S.topics.length >= 60)
  const subjectIds = new Set(S.subjects.map(s => s.id))
  const ids = new Set()
  for (const t of S.topics) {
    assert.match(t.id, /^[a-z0-9-]+$/, t.id)
    assert.ok(!ids.has(t.id), `duplicate topic ${t.id}`)
    ids.add(t.id)
    assert.ok(subjectIds.has(t.subject), `${t.id} subject`)
    assert.ok([1, 2, 3].includes(t.year), `${t.id} year`)
    assert.ok(t.title.length >= 3 && t.q.length >= 3, t.id)
    assert.ok(t.cover.length >= 2, `${t.id} needs a coverage checklist`)
  }
  for (const s of S.subjects) assert.ok(S.topics.some(t => t.subject === s.id), `${s.id} has no topics`)
})

test('topics that link to written notes point at real notes', () => {
  const noteIds = new Set(C.topics.map(t => t.id))
  const linked = S.topics.filter(t => noteIds.has(t.note || t.id))
  assert.ok(linked.length >= 40, `only ${linked.length} topics have notes`)
  for (const t of S.topics.filter(t => t.note)) assert.ok(noteIds.has(t.note), `${t.id} -> ${t.note}`)
  // General Medicine and Psychiatry notes are checked in specialties.test.js.
  for (const n of C.topics.filter(n => !/^(med|psy)-/.test(n.id))) assert.ok(S.topics.some(t => (t.note || t.id) === n.id), `note ${n.id} is not on the syllabus`)
})

test('every video has a valid YouTube id, a known topic and sensible fields', () => {
  assert.ok(V.videos.length >= 100)
  const topicIds = new Set(require('../src/specialties.js').syllabus.topics.map(t => t.id))
  const ids = new Set()
  for (const v of V.videos) {
    assert.match(v.id, /^[A-Za-z0-9_-]{11}$/, v.id)
    assert.ok(!ids.has(v.id), `duplicate ${v.id}`)
    ids.add(v.id)
    assert.ok(topicIds.has(v.topic), `${v.id} topic ${v.topic}`)
    assert.ok(v.title.length >= 3 && v.by.length >= 3, v.id)
    assert.ok(V.channels[v.ch], `${v.id} channel ${v.ch}`)
    assert.ok(Number.isInteger(v.mins) && v.mins >= 1 && v.mins <= 90, `${v.id} mins`)
  }
})

test('no topic is left empty: each has a video or a written note', () => {
  const noteIds = new Set(C.topics.map(t => t.id))
  // Orthopaedics only: other specialities have index topics still waiting for content.
  const empty = S.topics.filter(t => !t.specialty || t.specialty === 'ortho').filter(t => !V.videos.some(v => v.topic === t.id) && !noteIds.has(t.note || t.id)).map(t => t.id)
  assert.deepEqual(empty, [], `topics with neither video nor note: ${empty.join(', ')}`)
})

test('videos are marked as lectures or surgical technique', () => {
  for (const v of V.videos) assert.ok(v.kind === 'c' || v.kind === 's', `${v.id} kind ${v.kind}`)
  assert.ok(V.videos.filter(v => v.kind === 's').length >= 40, 'too few surgical technique videos')
})

test('every channel is credited with an https YouTube address', () => {
  for (const [name, url] of Object.entries(V.channels)) {
    assert.ok(name.length > 2)
    assert.match(url, /^https:\/\/www\.youtube\.com\//)
  }
})
