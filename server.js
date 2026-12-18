// Rounds server: serves the website, checks Google sign-in, stores accounts and chats.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const L = require('./src/logic.js')
const A = require('./src/accounts.js')
const C = require('./src/community.js')
const Library = require('./src/library.js')
const Moderation = require('./src/moderation.js')
const Pyq = require('./src/pyq.js')
const Guide = require('./src/guide-ai.js')
const { verifyIdToken, googleCerts } = require('./src/google.js')

const PORT = 4173
const COOKIE = 'rounds_session'
const SESSION_MS = 7 * 24 * 3600 * 1000
const MAX_BODY = 20000
const MAX_TEXT = 1000
const MAX_HISTORY = 200
const ROOM_POSTS_PER_MINUTE = 10
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }
const PUBLIC_FILES = new Set([
  '/index.html', '/styles.css', '/src/logic.js', '/src/notes.js', '/src/mcq.js', '/src/mcq2.js', '/src/practical.js', '/src/content.js', '/src/library.js', '/src/syllabus.js', '/src/videos-spec.js', '/src/videos.js', '/src/ui.js', '/src/player.js', '/src/guide.js', '/src/examq.js', '/src/past-papers.js', '/src/papers-dock.js','/src/views-bank.js', '/src/views-guide.js', '/src/auth.js',
  '/src/views-home.js', '/src/views-learn.js', '/src/views-library.js', '/src/views-discuss.js', '/src/views-chat.js', '/src/views-ask.js', '/src/specialties.js', '/src/syllabus-surgery.js', '/src/syllabus-ent.js', '/src/syllabus-ophthalmology.js', '/src/syllabus-medicine.js', '/src/med-notes-1.js', '/src/med-notes-2.js', '/src/med-notes-3.js', '/src/med-notes-4.js', '/src/psy-notes-1.js', '/src/psy-notes-2.js', '/src/psy-notes-3.js', '/src/spec-content.js', '/src/syllabus-psychiatry.js', '/src/cold-notes-1.js', '/src/cold-notes-2.js', '/src/cold-notes-3.js', '/src/app.js'
])
const DEFAULT_CHANNELS = [
  ['general', 'Everyone: plans, rotas and questions'], ['exam-prep', 'Exam preparation and viva practice'],
  ['trauma', 'Fractures and trauma'], ['paediatrics', 'Paediatric orthopaedics'],
  ['arthroplasty', 'Hip and knee replacement'], ['spine', 'Spine'],
  ['tumour', 'Bone and soft tissue tumours'], ['basic-science', 'Basic science'],
  ['hand', 'Hand and upper limb']
]
const SECURITY_HEADERS = {
  'Content-Security-Policy': [
    "default-src 'self'", "script-src 'self' https://accounts.google.com/gsi/",
    "connect-src 'self' https://accounts.google.com/gsi/", "frame-src https://accounts.google.com/gsi/ https://www.youtube-nocookie.com",
    "style-src 'self' 'unsafe-inline' https://accounts.google.com/gsi/style",
    "img-src 'self' data: https:", "object-src 'none'", "base-uri 'self'", "form-action 'self'"
  ].join('; '),
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
}

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

// ---- storage: one JSON file, replaced whole on each save ----
function seedDb() {
  const chats = DEFAULT_CHANNELS.map(([id, about]) => ({ id, type: 'channel', name: id, about, members: [], messages: [] }))
  const team = { id: 'rounds', name: 'Rounds team', email: '', phone: '', dept: '', role: 'Curators', stage: '', saved: [], reads: {} }
  return { users: { rounds: team }, chats, resources: [], votes: {}, flags: {}, cases: C.teachingCases(Date.now()), reports: [], pyq: [] }
}

function openStore(file) {
  let db = fs.existsSync(file) ? { ...seedDb(), ...JSON.parse(fs.readFileSync(file, 'utf8')) } : seedDb()
  return {
    get: () => db,
    set(next) {
      db = next
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(`${file}.tmp`, JSON.stringify(db))
      fs.renameSync(`${file}.tmp`, file)
    }
  }
}

// ---- request helpers ----
function checkOrigin(req) {
  if (!req.headers.origin) return
  try {
    if (new URL(req.headers.origin).host === req.headers.host) return
  } catch { /* fall through to refuse */ }
  throw new HttpError(403, 'Cross-site request refused.')
}

async function readJson(req) {
  if (!/^application\/json/.test(req.headers['content-type'] || '')) throw new HttpError(415, 'JSON required.')
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw new HttpError(413, 'Request too large.')
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
  } catch {
    throw new HttpError(400, 'Invalid JSON.')
  }
}

function pathParams(pattern, pathname) {
  try {
    return pattern.exec(pathname).slice(1).map(decodeURIComponent)
  } catch {
    throw new HttpError(400, 'Bad address.')
  }
}

function cookieOf(req) {
  const pair = (req.headers.cookie || '').split('; ').find(p => p.startsWith(`${COOKIE}=`))
  return pair ? pair.slice(COOKIE.length + 1) : ''
}

function sendJson(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY_HEADERS, ...headers })
  res.end(JSON.stringify(body))
}

function sendFile(res, urlPath) {
  const file = urlPath === '/' ? '/index.html' : urlPath
  if (!PUBLIC_FILES.has(file)) return sendJson(res, 404, { error: 'Not found.' })
  res.writeHead(200, { 'Content-Type': `${TYPES[path.extname(file)]}; charset=utf-8`, 'Cache-Control': 'no-cache', ...SECURITY_HEADERS })
  fs.createReadStream(path.join(__dirname, file)).pipe(res)
}

// ---- the app ----
// Only a real Discord invite is passed on to the page. Anything else is dropped.
const DISCORD_INVITE = /^https:\/\/(discord\.gg|discord\.com\/invite)\/[A-Za-z0-9-]{2,40}$/
const cleanInvite = value => (DISCORD_INVITE.test(String(value || '').trim()) ? String(value).trim() : '')

function createApp({ clientId, getCerts, dbFile, secureCookies = false, now = Date.now, discordInvite = '', guide = null }) {
  const store = openStore(dbFile)
  const sessions = new Map()
  const roomLimit = Moderation.makeLimiter(ROOM_POSTS_PER_MINUTE, 60000)

  const userIdOf = req => {
    const session = sessions.get(cookieOf(req))
    return session && session.expires > now() ? session.userId : null
  }
  const chatState = (db, me) => ({ me, chats: db.chats })
  const requireChat = (db, id) => db.chats.find(c => c.id === id) || (() => { throw new HttpError(404, 'Chat not found.') })()
  const requireMember = (chat, uid) => {
    if (!chat.members.includes(uid)) throw new HttpError(403, 'You are not in this chat.')
  }

  async function login(ctx) {
    if (!clientId) throw new HttpError(503, 'Google sign-in is not set up on this server.')
    let profile
    try {
      profile = await verifyIdToken(ctx.body.credential, { clientId, getCerts, now: now() })
    } catch {
      throw new HttpError(401, 'Google sign-in could not be verified.')
    }
    const db = store.get()
    const isNew = !db.users[profile.id]
    const withUser = { ...db, users: A.upsertUser(db.users, profile) }
    const next = isNew ? { ...withUser, chats: L.toggleJoin(chatState(withUser, profile.id), 'general').chats } : withUser
    store.set(next)
    const token = crypto.randomBytes(32).toString('hex')
    sessions.set(token, { userId: profile.id, expires: now() + SESSION_MS })
    ctx.setCookie(token, SESSION_MS / 1000)
    return { user: A.publicUser(next.users[profile.id]) }
  }

  function logout(ctx) {
    sessions.delete(cookieOf(ctx.req))
    ctx.setCookie('', 0)
    return { ok: true }
  }

  function updateMe(ctx) {
    const db = store.get()
    try {
      const users = A.updateProfile(db.users, ctx.uid, ctx.body)
      store.set({ ...db, users })
      return { user: A.publicUser(users[ctx.uid]) }
    } catch (error) {
      throw new HttpError(400, error.message)
    }
  }

  function listChats(ctx) {
    const db = store.get()
    const mine = db.chats.filter(c => c.members.includes(ctx.uid))
    const channels = db.chats.filter(c => c.type === 'channel')
      .map(c => ({ id: c.id, name: c.name, about: c.about, count: c.members.length, joined: c.members.includes(ctx.uid) }))
    const ids = new Set(mine.flatMap(c => [...(c.type === 'dm' ? c.members : []), ...c.messages.map(m => m.author)]))
    const people = Object.fromEntries([...ids].filter(id => db.users[id]).map(id => [id, A.publicUser(db.users[id])]))
    const chats = mine.map(c => ({ ...c, messages: c.messages.slice(-MAX_HISTORY) }))
    return { chats, channels, people, reads: db.users[ctx.uid].reads || {} }
  }

  function openDm(ctx) {
    const db = store.get()
    const other = String(ctx.body.userId || '')
    if (other === ctx.uid) throw new HttpError(400, 'You cannot message yourself.')
    if (!db.users[other]) throw new HttpError(404, 'Doctor not found.')
    store.set({ ...db, chats: L.openDm(chatState(db, ctx.uid), other).chats })
    return { id: L.dmId(ctx.uid, other) }
  }

  function postMessage(ctx, chatId) {
    const db = store.get()
    requireMember(requireChat(db, chatId), ctx.uid)
    const text = String(ctx.body.text || '').trim()
    const link = C.cleanLink(ctx.body.link)
    if (text.length > MAX_TEXT || (!text && !link)) throw new HttpError(400, `Messages must be 1 to ${MAX_TEXT} characters.`)
    if (requireChat(db, chatId).type === 'channel') {
      const found = L.findIdentifiers(text).filter(label => label !== 'full date')
      if (found.length) throw new HttpError(400, `Remove the ${found.join(', ')} before posting. Rooms are shared and must never hold patient details.`)
      const reason = Moderation.screen(text, link && link.title)
      if (reason) throw new HttpError(400, reason)
      if (!roomLimit(ctx.uid, now())) throw new HttpError(429, 'You are posting very fast. Wait a minute and try again.')
    }
    store.set({ ...db, chats: L.sendMessage(chatState(db, ctx.uid), chatId, text, now(), link).chats })
    return { ok: true }
  }

  function markRead(ctx, chatId) {
    const db = store.get()
    requireMember(requireChat(db, chatId), ctx.uid)
    const user = db.users[ctx.uid]
    const reads = { ...(user.reads || {}), [chatId]: now() }
    store.set({ ...db, users: { ...db.users, [ctx.uid]: { ...user, reads } } })
    return { ok: true }
  }

  const peopleOf = (db, ids) =>
    Object.fromEntries([...new Set(ids)].filter(id => db.users[id]).map(id => [id, A.publicUser(db.users[id])]))

  function library(ctx) {
    const db = store.get()
    const community = C.visibleResources(db)
    const votes = Object.fromEntries(Object.entries(db.votes).map(([id, who]) => [id, who.length]))
    const voted = Object.keys(db.votes).filter(id => db.votes[id].includes(ctx.uid))
    return { community, votes, mine: { voted, saved: db.users[ctx.uid].saved || [] }, people: peopleOf(db, community.map(r => r.addedBy)) }
  }

  function addResource(ctx) {
    const { db, resource } = C.addResource(store.get(), ctx.body, ctx.uid, now())
    store.set(db)
    return { resource }
  }

  const RESOURCE_ACTIONS = { vote: C.toggleVote, save: C.toggleSave, flag: C.flagResource }

  function resourceAction(ctx, id, action) {
    const db = store.get()
    if (!C.knownResource(db, id)) throw new HttpError(404, 'Resource not found.')
    store.set(RESOURCE_ACTIONS[action](db, id, ctx.uid))
    return { ok: true }
  }

  const REPORT_KINDS = ['video', 'topic', 'resource', 'question']
  const MAX_REPORTS = 1000
  const MAX_REPORT_NOTE = 300

  function addReport(ctx) {
    const { kind, id } = ctx.body
    const note = String(ctx.body.message || '').trim()
    if (!REPORT_KINDS.includes(kind) || !/^[\w-]{1,80}$/.test(String(id))) throw new HttpError(400, 'Choose what you are reporting.')
    if (note.length > MAX_REPORT_NOTE) throw new HttpError(400, `Keep the note under ${MAX_REPORT_NOTE} characters.`)
    const db = store.get()
    const already = db.reports.some(r => r.by === ctx.uid && r.kind === kind && r.id === id)
    if (!already && db.reports.length < MAX_REPORTS) store.set({ ...db, reports: [...db.reports, { kind, id, note, by: ctx.uid, at: now() }] })
    return { ok: true }
  }

  function listCases() {
    const db = store.get()
    const authors = db.cases.flatMap(c => [c.author, ...c.comments.map(m => m.author)])
    return { cases: db.cases, people: peopleOf(db, authors) }
  }

  function addCase(ctx) {
    const { db, item } = C.addCase(store.get(), ctx.body, ctx.uid, now())
    store.set(db)
    return { id: item.id }
  }

  function addCaseComment(ctx, caseId) {
    const db = store.get()
    if (!db.cases.some(c => c.id === caseId)) throw new HttpError(404, 'Case not found.')
    store.set(C.addCaseComment(db, caseId, ctx.body.text, ctx.uid, now()))
    return { ok: true }
  }

  const listPyq = () => ({ questions: Pyq.visible(store.get()) })

  function addPyq(ctx) {
    const { db, id, merged } = Pyq.addQuestion(store.get(), ctx.body, ctx.uid, now())
    store.set(db)
    return { id, merged }
  }

  function flagPyq(ctx, id) {
    const db = store.get()
    if (!(db.pyq || []).some(q => q.id === id)) throw new HttpError(404, 'Question not found.')
    store.set(Pyq.flagQuestion(db, id, ctx.uid))
    return { ok: true }
  }

  function joinChannel(ctx, chatId) {
    const db = store.get()
    if (requireChat(db, chatId).type !== 'channel') throw new HttpError(400, 'Not a channel.')
    store.set({ ...db, chats: L.toggleJoin(chatState(db, ctx.uid), chatId).chats })
    return { ok: true }
  }

  async function askGuide(ctx) {
    if (!guide) throw new HttpError(503, 'The AI guide is not switched on for this server.')
    try {
      return await guide.ask(ctx.uid, ctx.body)
    } catch (error) {
      throw error instanceof Guide.GuideError ? new HttpError(error.status, error.message) : error
    }
  }

  const routes = [
    ['GET', /^\/api\/config$/, () => ({ clientId, discordInvite: cleanInvite(discordInvite), guide: Boolean(guide) }), false],
    ['POST', /^\/api\/login$/, login, false],
    ['POST', /^\/api\/logout$/, logout, false],
    ['GET', /^\/api\/me$/, ctx => ({ user: A.publicUser(store.get().users[ctx.uid]) })],
    ['PUT', /^\/api\/me$/, updateMe],
    ['GET', /^\/api\/users$/, ctx => A.searchUsers(store.get().users, ctx.query.get('q'), ctx.uid)],
    ['GET', /^\/api\/chats$/, listChats],
    ['POST', /^\/api\/dm$/, openDm],
    ['POST', /^\/api\/chats\/([^/]+)\/messages$/, postMessage],
    ['POST', /^\/api\/chats\/([^/]+)\/read$/, markRead],
    ['POST', /^\/api\/channels\/([^/]+)\/join$/, joinChannel],
    ['GET', /^\/api\/library$/, library],
    ['POST', /^\/api\/resources$/, addResource],
    ['POST', /^\/api\/resources\/([^/]+)\/(vote|save|flag)$/, resourceAction],
    ['GET', /^\/api\/cases$/, listCases],
    ['POST', /^\/api\/cases$/, addCase],
    ['POST', /^\/api\/cases\/([^/]+)\/comments$/, addCaseComment],
    ['GET', /^\/api\/pyq$/, listPyq],
    ['POST', /^\/api\/pyq$/, addPyq],
    ['POST', /^\/api\/pyq\/([^/]+)\/flag$/, flagPyq],
    ['POST', /^\/api\/ask$/, askGuide],
    ['POST', /^\/api\/reports$/, addReport]
  ]

  async function handleApi(req, res, url) {
    const route = routes.find(([method, pattern]) => method === req.method && pattern.test(url.pathname))
    if (!route) throw new HttpError(404, 'Not found.')
    const [method, pattern, handler, needsLogin = true] = route
    const uid = userIdOf(req)
    if (needsLogin && !uid) throw new HttpError(401, 'Please sign in.')
    let setCookieHeader = null
    if (method !== 'GET') checkOrigin(req)
    const ctx = {
      req, uid, query: url.searchParams,
      body: method === 'GET' ? {} : await readJson(req),
      setCookie: (value, seconds) => {
        const secure = secureCookies ? '; Secure' : ''
        setCookieHeader = `${COOKIE}=${value}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${seconds}${secure}`
      }
    }
    const result = await handler(ctx, ...pathParams(pattern, url.pathname))
    sendJson(res, 200, result, setCookieHeader ? { 'Set-Cookie': setCookieHeader } : {})
  }

  return async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost')
      if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url)
      if (req.method !== 'GET') throw new HttpError(405, 'Method not allowed.')
      return sendFile(res, url.pathname)
    } catch (error) {
      const status = error instanceof HttpError || error instanceof C.InputError ? error.status : 500
      sendJson(res, status, { error: status === 500 ? 'Something went wrong.' : error.message })
    }
  }
}

function readConfig() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'))
  } catch {
    return {}
  }
}

if (require.main === module) {
  const clientId = process.env.GOOGLE_CLIENT_ID || readConfig().googleClientId || ''
  const discordInvite = process.env.DISCORD_INVITE || readConfig().discordInvite || ''
  const guide = Guide.fromEnv(process.env, message => process.stdout.write(message + '\n'))
  const app = createApp({ clientId, getCerts: googleCerts(), dbFile: path.join(__dirname, 'data', 'db.json'), discordInvite, guide })
  http.createServer(app).listen(PORT, '127.0.0.1', () => {
    process.stdout.write(`Rounds running at http://localhost:${PORT}\n`)
    if (!clientId) process.stdout.write('No Google client ID found: add it to config.json to enable sign-in.\n')
    process.stdout.write(guide ? `AI guide is on (${guide.model}).\n` : 'AI guide is off. Set OPENAI_API_KEY or ANTHROPIC_API_KEY to switch it on.\n')
  })
}

module.exports = { createApp, DEFAULT_CHANNELS, cleanInvite }
