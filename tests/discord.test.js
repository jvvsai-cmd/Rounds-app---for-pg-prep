const test = require('node:test')
const assert = require('node:assert')
const http = require('node:http')
const { spawnSync } = require('node:child_process')
const path = require('node:path')
const Setup = require('../tools/setup-discord.js')
const { subjects } = require('../src/syllabus.js')

const GUILD = '123456789012345678'
const TOKEN = 'super-secret-test-token'

// A tiny pretend Discord: keeps channels, roles and AutoMod rules in memory.
function fakeDiscord({ throttleOnce = false, deny = false } = {}) {
  const state = { channels: [], roles: [], rules: [], messages: [], overwrites: [], calls: [], tokens: new Set() }
  let next = 1000, throttled = false
  const server = http.createServer((req, res) => {
    let raw = ''
    req.on('data', c => { raw += c })
    req.on('end', () => {
      state.tokens.add(req.headers.authorization)
      const body = raw ? JSON.parse(raw) : {}
      const url = req.url
      state.calls.push(`${req.method} ${url}`)
      const send = (code, data) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)) }
      if (deny) return send(403, { message: 'Missing Permissions' })
      if (throttleOnce && !throttled && req.method === 'POST') { throttled = true; return send(429, { retry_after: 0.01 }) }
      const add = (list, item) => { const full = { id: String(next++), ...item }; list.push(full); return full }
      if (req.method === 'GET' && url === `/guilds/${GUILD}`) return send(200, { id: GUILD })
      if (req.method === 'GET' && url === '/users/@me') return send(200, { id: 'bot1' })
      if (req.method === 'GET' && url.endsWith('/channels')) return send(200, state.channels)
      if (req.method === 'GET' && url.endsWith('/roles')) return send(200, state.roles)
      if (req.method === 'GET' && url.endsWith('/auto-moderation/rules')) return send(200, state.rules)
      if (req.method === 'POST' && url.endsWith('/channels')) return send(200, add(state.channels, body))
      if (req.method === 'POST' && url.endsWith('/roles')) return send(200, add(state.roles, body))
      if (req.method === 'POST' && url.endsWith('/auto-moderation/rules')) return send(200, add(state.rules, body))
      if (req.method === 'POST' && url.endsWith('/messages')) return send(200, add(state.messages, { ...body, channel: url.split('/')[2] }))
      if (req.method === 'PUT' && url.includes('/permissions/')) { state.overwrites.push({ url, ...body }); return send(204, {}) }
      send(404, { message: 'unknown' })
    })
  })
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({ state, server, base: `http://127.0.0.1:${server.address().port}` })))
}

const setup = async (t, options) => {
  const fake = await fakeDiscord(options)
  t.after(() => fake.server.close())
  const request = Setup.makeClient({ token: TOKEN, base: fake.base, pause: async () => {} })
  return { ...fake, request }
}

test('builds a channel for every syllabus subject and the key community spaces', () => {
  const names = Setup.plan().categories.flatMap(c => c.channels.map(ch => ch.name))
  for (const s of subjects) assert.ok(names.includes(s.id), s.id)
  for (const n of ['rules', 'share-resources', 'previous-papers', 'thesis-help', 'case-discussion']) assert.ok(names.includes(n), n)
  assert.strictEqual(new Set(names).size, names.length)
  for (const n of names) assert.match(n, /^[a-z0-9-]{1,100}$/)
})

test('sets up the server once and leaves it alone the second time', async t => {
  const { state, request } = await setup(t)
  const first = await Setup.run({ request, guildId: GUILD })
  assert.strictEqual(first.failed.length, 0, first.failed.join('; '))
  assert.ok(state.channels.some(c => c.name === 'rules'))
  assert.ok(state.roles.some(r => r.name === 'Moderator'))
  assert.strictEqual(state.rules.length, 6)
  assert.strictEqual(state.messages.length, 1)
  assert.ok(state.messages[0].content.includes('Never post patient details'))
  assert.ok(state.overwrites.length >= 4, 'read-only channels locked')

  const before = state.channels.length
  const second = await Setup.run({ request, guildId: GUILD })
  assert.strictEqual(second.created.length, 0)
  assert.strictEqual(state.channels.length, before)
  assert.strictEqual(state.rules.length, 6)
  assert.strictEqual(state.messages.length, 1)
})

test('the mod log is private and AutoMod alerts go to it', async t => {
  const { state, request } = await setup(t)
  await Setup.run({ request, guildId: GUILD })
  const log = state.channels.find(c => c.name === 'mod-log')
  assert.ok(log.permission_overwrites.some(o => o.id === GUILD && BigInt(o.deny) & (1n << 10n)))
  assert.ok(state.rules.every(r => r.actions.some(a => a.type === 2 && a.metadata.channel_id === log.id)))
})

test('AutoMod patterns catch phone and record numbers but not clinical text', () => {
  const p = Setup.patterns()
  const hit = (src, text) => new RegExp(src.replace('(?i)', ''), src.startsWith('(?i)') ? 'i' : '').test(text)
  assert.ok(hit(p.phone, 'call 9876543210'))
  assert.ok(hit(p.phone, 'call +91 9876543210'))
  assert.ok(hit(p.phoneSpaced, 'call 98765 43210'))
  assert.ok(hit(p.record, 'UHID: 445566'))
  assert.ok(hit(p.aadhaarLike, '1234 5678 9012'))
  assert.ok(hit(p.shortener, 'see bit.ly/xyz'))
  assert.ok(!hit(p.phone, 'The Garden classification, 2026 data, 120 patients'))
  assert.ok(!hit(p.record, 'MRN is a hospital record number'))
  for (const rule of Setup.autoModRules('1')) {
    for (const re of rule.trigger_metadata.regex_patterns || []) assert.ok(re.length <= 260)
    assert.ok(rule.name.startsWith('Rounds: '))
  }
})

test('waits and retries when Discord asks it to slow down', async t => {
  const { request } = await setup(t, { throttleOnce: true })
  const summary = await Setup.run({ request, guildId: GUILD })
  assert.strictEqual(summary.failed.length, 0)
})

test('explains a permission problem without showing the token', async t => {
  const { request } = await setup(t, { deny: true })
  await assert.rejects(Setup.run({ request, guildId: GUILD }), e => /Manage Channels/.test(e.message) && !e.message.includes(TOKEN))
})

test('dry run touches nothing and needs no token', () => {
  const script = path.join(__dirname, '..', 'tools', 'setup-discord.js')
  const run = args => spawnSync(process.execPath, [script, ...args], { env: { PATH: process.env.PATH }, encoding: 'utf8' })
  const dry = run([GUILD, '--dry-run'])
  assert.strictEqual(dry.status, 0, dry.stderr)
  assert.match(dry.stdout, /Would create/)
  assert.ok(!dry.stdout.includes('Bot '))
  const noToken = run([GUILD])
  assert.strictEqual(noToken.status, 1)
  assert.match(noToken.stderr, /DISCORD_TOKEN/)
})

test('only a real Discord invite reaches the page', () => {
  const { cleanInvite } = require('../server.js')
  assert.strictEqual(cleanInvite('https://discord.gg/abcDEF123'), 'https://discord.gg/abcDEF123')
  assert.strictEqual(cleanInvite('https://discord.com/invite/rounds-ortho'), 'https://discord.com/invite/rounds-ortho')
  for (const bad of ['', undefined, 'http://discord.gg/abc', 'https://discord.gg.evil.com/abc', 'https://evil.com/discord.gg/abc', 'javascript:alert(1)', 'https://discord.gg/a b'])
    assert.strictEqual(cleanInvite(bad), '', String(bad))
})
