// Server only. Shared resources, votes, saves, cases and message links. Each function returns a new db.
const crypto = require('node:crypto')
const L = require('./logic.js')
const Library = require('./library.js')
const Moderation = require('./moderation.js')

const KINDS = ['video', 'book', 'reference', 'journal', 'exam', 'career', 'abroad', 'guidance', 'telegram', 'event', 'other']
const AUDIENCES = ['MBBS', 'Intern', 'PG', 'Consultant', 'AYUSH']
const CASE_KINDS = ['case', 'dilemma', 'career']
const HIDE_AFTER_FLAGS = 3
const MAX_ADDS_PER_HOUR = 10
const HOUR_MS = 3600000
const MAX_URL = 300
const INTERNAL_LINK = /^#\/(learn|discuss|video)\/[A-Za-z0-9_-]{1,60}$/
const WEB_ADDRESS_ERROR = 'Enter a full web address starting with https://'

class InputError extends Error {
  constructor(message, status = 400) {
    super(message)
    this.status = status
  }
}

const toggle = (list, value) => (list.includes(value) ? list.filter(v => v !== value) : [...list, value])
const newId = prefix => `${prefix}-${crypto.randomBytes(5).toString('hex')}`

function text(value, min, max, label) {
  const clean = String(value || '').trim()
  if (clean.length < min || clean.length > max) throw new InputError(`${label} must be ${min} to ${max} characters.`)
  return clean
}

function cleanUrl(raw) {
  let url
  try {
    url = new URL(String(raw).trim())
  } catch {
    throw new InputError(WEB_ADDRESS_ERROR)
  }
  if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.username || url.password) throw new InputError(WEB_ADDRESS_ERROR)
  for (const key of [...url.searchParams.keys()]) if (key.startsWith('utm_')) url.searchParams.delete(key)
  if (url.href.length > MAX_URL) throw new InputError('That web address is too long.')
  return url.href
}

function urlKey(href) {
  const url = new URL(href)
  return url.hostname.replace(/^www\./, '') + url.pathname.replace(/\/$/, '') + url.search
}

function cleanDate(value) {
  const ok = /^\d{4}-\d{2}-\d{2}$/.test(String(value)) && !Number.isNaN(Date.parse(value))
  if (!ok) throw new InputError('Pick a valid date for the event.')
  return value
}

function cleanResource(input, now, author) {
  if (!KINDS.includes(input.kind)) throw new InputError('Choose a type.')
  const levels = [].concat(input.audience || []).filter(a => AUDIENCES.includes(a))
  const resource = {
    id: newId('r'), title: text(input.title, 3, 120, 'Title'), url: cleanUrl(input.url), kind: input.kind,
    area: text(input.area || 'Orthopaedics', 2, 40, 'Speciality'), audience: levels.length ? levels : AUDIENCES,
    note: String(input.note || '').trim().slice(0, 200), addedBy: author, at: now
  }
  return input.kind === 'event' ? { ...resource, date: cleanDate(input.date) } : resource
}

function addResource(db, input, uid, now) {
  const resource = cleanResource(input, now, uid)
  checkClean(resource.title, resource.note)
  const recent = db.resources.filter(r => r.addedBy === uid && now - r.at < HOUR_MS).length
  if (recent >= MAX_ADDS_PER_HOUR) throw new InputError('You have shared a lot in the last hour. Try again later.', 429)
  const key = urlKey(resource.url)
  const known = [...db.resources, ...Library.resources.filter(r => r.url)]
  if (known.some(r => urlKey(r.url) === key)) throw new InputError('That link is already in the library.')
  return { db: { ...db, resources: [resource, ...db.resources] }, resource }
}

const toggleVote = (db, id, uid) => ({ ...db, votes: { ...db.votes, [id]: toggle(db.votes[id] || [], uid) } })

function toggleSave(db, id, uid) {
  const user = db.users[uid]
  return { ...db, users: { ...db.users, [uid]: { ...user, saved: toggle(user.saved || [], id) } } }
}

const flagResource = (db, id, uid) => ({ ...db, flags: { ...db.flags, [id]: [...new Set([...(db.flags[id] || []), uid])] } })

const visibleResources = db => db.resources.filter(r => (db.flags[r.id] || []).length < HIDE_AFTER_FLAGS)

const knownResource = (db, id) => Library.resources.some(r => r.id === id) || db.resources.some(r => r.id === id)

function checkNoIdentifiers(...parts) {
  const found = L.findIdentifiers(parts.join(' '))
  if (found.length) throw new InputError(`Remove the ${found.join(', ')} before posting.`)
  checkClean(...parts)
}

function checkClean(...parts) {
  const reason = Moderation.screen(...parts)
  if (reason) throw new InputError(reason)
}

function addCase(db, input, uid, now) {
  if (!CASE_KINDS.includes(input.kind)) throw new InputError('Choose a type.')
  const item = {
    id: newId('k'), author: uid, kind: input.kind, area: text(input.area || 'Orthopaedics', 2, 40, 'Speciality'),
    title: text(input.title, 5, 120, 'Title'), summary: text(input.summary, 10, 2000, 'Details'), at: now, comments: []
  }
  checkNoIdentifiers(item.title, item.summary)
  return { db: { ...db, cases: [item, ...db.cases] }, item }
}

function addCaseComment(db, caseId, body, uid, now) {
  const comment = { author: uid, text: text(body, 1, 1000, 'Comment'), at: now }
  checkNoIdentifiers(comment.text)
  const cases = db.cases.map(c => (c.id === caseId ? { ...c, comments: [...c.comments, comment] } : c))
  return { ...db, cases }
}

function cleanLink(input) {
  if (!input) return null
  const title = String(input.title || '').trim()
  if (title.length < 3 || title.length > 120) throw new InputError('That link needs a title of 3 to 120 characters.')
  if (INTERNAL_LINK.test(String(input.url))) return { title, url: input.url }
  try {
    return { title, url: cleanUrl(input.url) }
  } catch {
    throw new InputError('That link is not allowed.')
  }
}

// Worked examples shown on a fresh install, written by the "Rounds team" account.
function teachingCases(now) {
  const make = (id, kind, area, title, summary) => ({ id, author: 'rounds', kind, area, title, summary, at: now, comments: [] })
  return [
    make('k-teach-1', 'case', 'Trauma', 'Worsening pain after tibial nailing', 'Man in his 30s, 6 hours after an intramedullary nail for a closed tibial shaft fracture. Pain is increasing despite regular analgesia and the calf feels tense. Pulses are present. What is your next step, and what if the pressures are borderline?'),
    make('k-teach-2', 'case', 'Arthroplasty', 'Painful total knee replacement at 8 months', 'Woman in her 60s with ongoing pain and stiffness after a total knee replacement 8 months ago. Radiographs look well aligned and CRP is mildly raised. How would you work her up?'),
    make('k-teach-3', 'career', 'Careers', 'MS seat now, or wait for a better rank?', 'A recent MBBS graduate can take an orthopaedics seat in a lower-ranked college, or drop a year to aim for a better one. What matters most for long-term training quality: the college, the case load, or the seniors?')
  ]
}

module.exports = {
  KINDS, AUDIENCES, CASE_KINDS, InputError, addResource, toggleVote, toggleSave, flagResource, visibleResources,
  knownResource, addCase, addCaseComment, cleanLink, teachingCases
}
