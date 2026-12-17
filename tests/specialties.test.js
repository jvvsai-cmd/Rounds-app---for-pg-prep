const test = require('node:test')
const assert = require('node:assert')
const Sp = require('../src/specialties.js')
const Pyq = require('../src/pyq.js')
const Library = require('../src/library.js')

const { syllabus } = Sp

test('every speciality has an index with unique ids, and Orthopaedics is unchanged in size', () => {
  const ids = [...syllabus.subjects, ...syllabus.topics].map(x => x.id)
  assert.strictEqual(new Set(syllabus.topics.map(t => t.id)).size, syllabus.topics.length)
  assert.strictEqual(new Set(syllabus.subjects.map(s => s.id)).size, syllabus.subjects.length)
  assert.ok(ids.every(id => /^[a-z0-9-]+$/.test(id)))
  assert.strictEqual(Sp.topicsOf('ortho').length, 222)
  for (const spec of Sp.list) assert.ok(Sp.topicsOf(spec.id).length >= 50, spec.id)
})

test('each indexed topic is complete and sits under a subject of its own speciality', () => {
  for (const spec of Sp.list.filter(s => s.rows)) {
    for (const t of Sp.topicsOf(spec.id)) {
      assert.ok(t.title && t.cover.length && t.cover.every(Boolean), t.id)
      assert.ok([1, 2, 3].includes(t.year), t.id)
      assert.ok(Sp.subjectsOf(spec.id).some(s => s.id === t.subject), t.id)
      assert.strictEqual(Sp.specialtyOf(t.id), spec.id)
    }
  }
})

test('every subject of the new specialities is placed in exactly one theory paper', () => {
  for (const spec of Sp.list.filter(s => s.papers)) {
    assert.deepStrictEqual(spec.papers.map(p => p.id), ['p1', 'p2', 'p3', 'p4', 'other'])
    assert.deepStrictEqual(spec.papers.flatMap(p => p.subjects).sort(), Sp.subjectsOf(spec.id).map(s => s.id).sort(), spec.id)
  }
})

test('previous-year questions can be added under a medicine or psychiatry topic', () => {
  for (const topic of [Sp.topicsOf('medicine')[0], Sp.topicsOf('psychiatry')[0]]) {
    const input = { text: 'Write a short note on this topic in detail.', topic: topic.id, univ: 'knruhs', paper: 'p1', kind: 'short', year: 2024 }
    assert.strictEqual(Pyq.addQuestion({}, input, 'u', Date.parse('2026-01-01')).db.pyq[0].topic, topic.id)
  }
})

test('the library has resources for each speciality', () => {
  for (const spec of Sp.list) assert.ok(Library.resources.filter(r => r.area === spec.name).length >= 5, spec.name)
})

test('General Medicine and Psychiatry topics with notes have four questions with mixed answer positions', () => {
  const C = require('../src/content.js')
  for (const id of ['medicine', 'psychiatry']) {
    const noted = Sp.topicsOf(id).filter(t => C.topics.some(n => n.id === t.id))
    assert.strictEqual(noted.length, { medicine: 96, psychiatry: 59 }[id])
    for (const t of noted) assert.strictEqual(C.questionsFor(t.id).length, 4, `${t.id} questions`)
    const mine = C.questions.filter(q => Sp.specialtyOf(q.topic) === id)
    assert.strictEqual(mine.length, noted.length * 4)
    for (let i = 0; i < 4; i++) assert.ok(mine.filter(q => q.answer === i).length > mine.length / 8, `${id} answer position ${i}`)
  }
})
