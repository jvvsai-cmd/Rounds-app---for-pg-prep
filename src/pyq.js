// Server only. The shared previous-year question bank.
// Residents add one question they remember, with the university, year and paper. The same question
// asked again adds a line to that question, so "asked 3 times" is a real signal. Authors are not shown.
// Whole papers are never stored: each entry is a single short question.
const crypto = require('node:crypto')
const L = require('./logic.js')
const Moderation = require('./moderation.js')
const Guide = require('./guide.js')
const Syllabus = require('./specialties.js').syllabus
const { InputError } = require('./community.js')

const UNIVERSITIES = [...Guide.universities.map(u => u.id), 'other']
const PAPERS = [...Guide.paperMap.map(p => p.id), 'other']
const KINDS = ['essay', 'short', 'viva', 'spotter']
const MIN_YEAR = 1990
const MIN_TEXT = 15
const MAX_TEXT = 300
const MAX_PER_HOUR = 15
const HIDE_AFTER_FLAGS = 3
const MAX_QUESTIONS = 5000
const HOUR_MS = 3600000

const key = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

function addQuestion(db, input, uid, now) {
  const pyq = db.pyq || []
  const text = String(input.text || '').trim().replace(/\s+/g, ' ')
  if (text.length < MIN_TEXT || text.length > MAX_TEXT) throw new InputError(`The question must be ${MIN_TEXT} to ${MAX_TEXT} characters. Add one question at a time, not a whole paper.`)
  if (!Syllabus.topics.some(t => t.id === input.topic)) throw new InputError('Choose a topic.')
  if (!UNIVERSITIES.includes(input.univ)) throw new InputError('Choose a university.')
  if (!PAPERS.includes(input.paper)) throw new InputError('Choose a paper.')
  if (!KINDS.includes(input.kind)) throw new InputError('Choose a question type.')
  const year = Number(input.year)
  const thisYear = new Date(now).getFullYear()
  if (!Number.isInteger(year) || year < MIN_YEAR || year > thisYear) throw new InputError(`Year must be between ${MIN_YEAR} and ${thisYear}.`)
  const found = L.findIdentifiers(text).filter(label => label !== 'full date')
  if (found.length) throw new InputError(`Remove the ${found.join(', ')} before posting.`)
  const reason = Moderation.screen(text)
  if (reason) throw new InputError(reason)

  const recent = pyq.flatMap(q => q.seen).filter(s => s.by === uid && now - s.at < HOUR_MS).length
  if (recent >= MAX_PER_HOUR) throw new InputError('You have added a lot in the last hour. Try again later.', 429)
  const seen = { univ: input.univ, year, paper: input.paper, by: uid, at: now }

  const same = pyq.find(q => key(q.text) === key(text))
  if (same) {
    if (same.seen.some(s => s.univ === seen.univ && s.year === year && s.paper === seen.paper)) throw new InputError('That question is already recorded for that exam.')
    return { db: { ...db, pyq: pyq.map(q => (q === same ? { ...q, seen: [...q.seen, seen] } : q)) }, id: same.id, merged: true }
  }
  if (pyq.length >= MAX_QUESTIONS) throw new InputError('The question bank is full for now.', 503)
  const item = { id: `q-${crypto.randomBytes(5).toString('hex')}`, topic: input.topic, kind: input.kind, text, seen: [seen], flags: [] }
  return { db: { ...db, pyq: [item, ...pyq] }, id: item.id, merged: false }
}

const flagQuestion = (db, id, uid) => ({ ...db, pyq: (db.pyq || []).map(q => (q.id === id && !q.flags.includes(uid) ? { ...q, flags: [...q.flags, uid] } : q)) })

// What the page gets: no authors, no flag lists, hidden items left out.
function visible(db) {
  return (db.pyq || []).filter(q => q.flags.length < HIDE_AFTER_FLAGS).map(q => ({
    id: q.id, topic: q.topic, kind: q.kind, text: q.text,
    seen: q.seen.map(({ univ, year, paper }) => ({ univ, year, paper }))
  }))
}

module.exports = { addQuestion, flagQuestion, visible, UNIVERSITIES, PAPERS, KINDS }
