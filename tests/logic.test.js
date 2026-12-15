const test = require('node:test')
const assert = require('node:assert')
const L = require('../src/logic.js')

const base = () => ({
  me: 'u1',
  chats: [{ id: 'c1', type: 'channel', members: [], messages: [] }],
  quiz: { xp: 0, streak: 0, lastDay: null, answered: {}, day: null, todayCount: 0 }
})

test('flags phone numbers, record numbers, emails and dates', () => {
  for (const bad of ['call 9876543210', 'MRN: 44821', 'a@b.com', 'born 12/03/1970']) {
    assert.ok(L.findIdentifiers(bad).length > 0, bad)
  }
  assert.deepStrictEqual(L.findIdentifiers('58 year old, BP 90/60, HR 120'), [])
})

test('ignores an empty message', () => {
  const s = base()
  assert.strictEqual(L.sendMessage(s, 'c1', ' ', 1), s)
})

test('sends a text message and a link-only message, then joins a channel', () => {
  let s = L.sendMessage(base(), 'c1', ' hello ', 2)
  const link = { title: 'Scaphoid', url: '#/learn/scaphoid' }
  s = L.sendMessage(s, 'c1', '', 3, link)
  s = L.toggleJoin(s, 'c1')
  assert.strictEqual(s.chats[0].messages[0].text, 'hello')
  assert.deepStrictEqual(s.chats[0].messages[1].link, link)
  assert.deepStrictEqual(s.chats[0].members, ['u1'])
})

test('opens one private chat per colleague', () => {
  const once = L.openDm(base(), 'u2')
  assert.strictEqual(L.openDm(once, 'u2'), once)
  assert.strictEqual(once.chats.length, 2)
})

test('awards XP once per question and counts daily streaks', () => {
  const q = { id: 'q1', answer: 1 }
  const first = L.answerQuiz(base(), q, 1, '2026-12-14')
  assert.strictEqual(first.quiz.xp, 10)
  assert.strictEqual(L.answerQuiz(first, q, 1, '2026-12-14'), first)
  const next = L.answerQuiz(first, { id: 'q2', answer: 0 }, 3, '2026-12-15')
  assert.strictEqual(next.quiz.xp, 10)
  assert.strictEqual(next.quiz.streak, 2)
  const later = L.answerQuiz(next, { id: 'q3', answer: 0 }, 0, '2026-12-20')
  assert.strictEqual(later.quiz.streak, 1)
})

test('counts questions answered today and restarts the count each day', () => {
  let s = L.answerQuiz(base(), { id: 'a', answer: 0 }, 0, '2026-12-14')
  s = L.answerQuiz(s, { id: 'b', answer: 0 }, 1, '2026-12-14')
  assert.strictEqual(s.quiz.todayCount, 2)
  s = L.answerQuiz(s, { id: 'c', answer: 0 }, 0, '2026-12-15')
  assert.strictEqual(s.quiz.todayCount, 1)
})

test('a missed question comes back for review the next day', () => {
  const q = { id: 'r1', answer: 1 }
  const s = L.answerQuiz(base(), q, 0, '2026-12-14')
  assert.deepStrictEqual(L.dueIds(s.quiz, '2026-12-14'), [])
  assert.deepStrictEqual(L.dueIds(s.quiz, '2026-12-15'), ['r1'])
})

test('a correct answer returns after three days and cannot be repeated before it is due', () => {
  const q = { id: 'r2', answer: 1 }
  const s = L.answerQuiz(base(), q, 1, '2026-12-14')
  assert.strictEqual(L.answerQuiz(s, q, 1, '2026-12-16'), s)
  assert.deepStrictEqual(L.dueIds(s.quiz, '2026-12-16'), [])
  assert.deepStrictEqual(L.dueIds(s.quiz, '2026-12-17'), ['r2'])
})

test('reviews move a question up a box when right, reset it when wrong, and give no extra XP', () => {
  const q = { id: 'r3', answer: 2 }
  let s = L.answerQuiz(base(), q, 2, '2026-12-14')
  const xp = s.quiz.xp
  s = L.answerQuiz(s, q, 2, '2026-12-17')
  assert.strictEqual(s.quiz.xp, xp)
  assert.deepStrictEqual(L.dueIds(s.quiz, '2026-12-23'), [])
  assert.deepStrictEqual(L.dueIds(s.quiz, '2026-12-24'), ['r3'])
  s = L.answerQuiz(s, q, 0, '2026-12-24')
  assert.deepStrictEqual(L.dueIds(s.quiz, '2026-12-25'), ['r3'])
})

test('keeps a per-day activity history', () => {
  let s = L.answerQuiz(base(), { id: 'h1', answer: 0 }, 0, '2026-12-14')
  s = L.answerQuiz(s, { id: 'h2', answer: 0 }, 0, '2026-12-14')
  s = L.answerQuiz(s, { id: 'h3', answer: 0 }, 0, '2026-12-15')
  assert.deepStrictEqual(s.quiz.history, { '2026-12-14': 2, '2026-12-15': 1 })
})
