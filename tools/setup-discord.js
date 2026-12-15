// Sets up a Discord server for the Rounds community: channels that follow the syllabus, a rules post,
// a Moderator role, a private mod log, and Discord's own AutoMod filters for spam, abuse and patient details.
//
//   Windows PowerShell:  $env:DISCORD_TOKEN = "<bot token>"; node tools/setup-discord.js <server id>
//   See what it would do without touching Discord:  node tools/setup-discord.js <server id> --dry-run
//
// The token is read only from the DISCORD_TOKEN environment variable. It is never printed or saved.
// Running it again is safe: anything that already exists is left alone.
const { subjects } = require('../src/syllabus.js')
const { ABUSE, SPAM_PHRASES, SHORTENER_HOSTS } = require('../src/moderation.js')

const API = 'https://discord.com/api/v10'
const PERM = { viewChannel: 1n << 10n, sendMessages: 1n << 11n, manageMessages: 1n << 13n, moderateMembers: 1n << 40n }
const TYPE = { text: 0, category: 4 }
const AUTOMOD = { keyword: 1, spam: 3, preset: 4, mentionSpam: 5 }
const ACTION_BLOCK = 1
const ACTION_ALERT = 2
const MENTION_LIMIT = 5
const RETRIES = 5
const MOD_ROLE = 'Moderator'
const MOD_LOG = 'mod-log'
const RULE_PREFIX = 'Rounds: '

const RULES = [
  '**Welcome to Rounds.** This server is for orthopaedic learning: residents, practising surgeons and everyone who teaches them. It is free and run by volunteers.',
  '',
  '**1. Never post patient details.** No names, phone numbers, hospital or record numbers, or faces. Remove names and dates from X-rays and photographs before you share them. Say "a 34-year-old man", not who he is.',
  '**2. Share to help, and say where it came from.** Add the source or a link. Post original notes, free public links, and your own experience.',
  '**3. No paid-course content.** Do not post copied lectures, PDFs of paid courses, pirated books, or "leaked" exam papers. Share a link to the university or host instead.',
  '**4. Be professional.** Disagree with the idea, not the person. No abuse, no discrimination.',
  '**5. No adverts or scams.** No selling, referral links, "join my channel", or money schemes.',
  '**6. This is education, not medical advice.** Check facts against standard textbooks and your unit protocols before using them on a patient.',
  '',
  'Spot a problem? Message a Moderator, or react with a flag. Mistakes in notes or MCQs are welcome in #share-resources, and in the app through "Report a problem".'
].join('\n')

const LEARN_TOPIC_MAX = 1000

const plan = () => ({
  categories: [
    { name: 'START HERE', channels: [
      { name: 'rules', topic: 'Read this first', readonly: true, post: RULES },
      { name: 'announcements', topic: 'News from the Rounds team', readonly: true },
      { name: 'introductions', topic: 'Say hello: your year, your hospital city, what you want to learn' }
    ] },
    { name: 'LEARN', channels: subjects.map(s => ({ name: s.id, topic: s.about.slice(0, LEARN_TOPIC_MAX) })) },
    { name: 'EXAM AND THESIS', channels: [
      { name: 'mcq-of-the-day', topic: 'One question a day. Post your answer and your reason' },
      { name: 'exam-strategy', topic: 'How to study, answer short notes, and handle the viva' },
      { name: 'previous-papers', topic: 'Links to university papers. Links only, no copied papers' },
      { name: 'thesis-help', topic: 'Topics, protocols, ethics committees, statistics' }
    ] },
    { name: 'SHARE', channels: [
      { name: 'share-resources', topic: 'Free, public learning links with a one-line note. Report errors here too' },
      { name: 'surgical-technique-videos', topic: 'Public operative videos and what you learned from them' },
      { name: 'case-discussion', topic: 'Anonymous cases only. No patient details at all' },
      { name: 'cme-and-conferences', topic: 'Courses, CMEs, conferences and workshops' },
      { name: 'careers-and-abroad', topic: 'Fellowships, senior residency, jobs and going abroad' }
    ] },
    { name: 'HANGOUT', channels: [{ name: 'off-topic', topic: 'Everything else, kept polite' }] }
  ]
})

const patterns = () => ({
  phone: String.raw`\b(?:\+?91[\s-]?)?[6-9]\d{9}\b`,
  phoneSpaced: String.raw`\b[6-9]\d{4}[\s-]?\d{5}\b`,
  record: String.raw`(?i)\b(?:uhid|mrn|ip\s?no|op\s?no|patient\s?id|aadhaar|aadhar)\b\s*[:#-]?\s*\d+`,
  aadhaarLike: String.raw`\b\d{4}\s\d{4}\s\d{4}\b`,
  shortener: '(?i)\\b(?:' + SHORTENER_HOSTS.map(d => d.replace('.', '\\.')).join('|') + ')/'
})

function autoModRules(alertChannelId) {
  const p = patterns()
  const actions = message => [{ type: ACTION_BLOCK, metadata: { custom_message: message } }, ...(alertChannelId ? [{ type: ACTION_ALERT, metadata: { channel_id: alertChannelId } }] : [])]
  const rule = (name, trigger_type, trigger_metadata, message) => ({ name: RULE_PREFIX + name, event_type: 1, trigger_type, trigger_metadata, actions: actions(message), enabled: true })
  return [
    rule('abusive language', AUTOMOD.keyword, { keyword_filter: ABUSE }, 'Please keep the language professional.'),
    rule('ads and scams', AUTOMOD.keyword, { keyword_filter: SPAM_PHRASES, regex_patterns: [p.shortener] }, 'No adverts, scams or link shorteners, please.'),
    rule('patient details', AUTOMOD.keyword, { regex_patterns: [p.phone, p.phoneSpaced, p.record, p.aadhaarLike] }, 'Do not share patient details or phone and record numbers.'),
    rule('profanity and slurs', AUTOMOD.preset, { presets: [1, 2, 3] }, 'Please keep the language professional.'),
    rule('spam', AUTOMOD.spam, {}, 'That looks like spam.'),
    rule('mention spam', AUTOMOD.mentionSpam, { mention_total_limit: MENTION_LIMIT }, 'Please do not mass-mention people.')
  ]
}

function makeClient({ token, base = API, dry = false, fetchImpl = fetch, pause = ms => new Promise(r => setTimeout(r, ms)), log = () => {} }) {
  let fake = 0
  return async function request(method, path, body) {
    if (dry) {
      log(`  ${method} ${path}`)
      return method === 'GET' ? [] : { id: `dry-${++fake}` }
    }
    for (let attempt = 0; attempt <= RETRIES; attempt++) {
      const res = await fetchImpl(base + path, {
        method,
        headers: { Authorization: `Bot ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'DiscordBot (rounds-setup, 1.0)' },
        body: body === undefined ? undefined : JSON.stringify(body)
      })
      if (res.status === 429 && attempt < RETRIES) {
        const wait = Number((await res.json().catch(() => ({}))).retry_after) || 1
        await pause(Math.ceil(wait * 1000))
        continue
      }
      const data = await res.json().catch(() => ({}))
      if (res.status === 401) throw new Error('Discord did not accept the bot token. Check DISCORD_TOKEN.')
      if (res.status === 403) throw new Error(`Discord refused ${method} ${path}. Give the bot Manage Channels, Manage Roles and Manage Server, and put its role high enough in the list.`)
      if (!res.ok) throw new Error(`Discord said ${res.status} for ${method} ${path}: ${data.message || 'error'}`)
      return data
    }
  }
}

async function run({ request, guildId, log = () => {} }) {
  const summary = { created: [], kept: [], failed: [] }
  const made = name => summary.created.push(name)
  const had = name => summary.kept.push(name)
  const step = async (name, fn) => { try { await fn() } catch (e) { summary.failed.push(`${name}: ${e.message}`) } }

  await request('GET', `/guilds/${guildId}`)
  const me = await request('GET', '/users/@me')
  const channels = await request('GET', `/guilds/${guildId}/channels`)
  const roles = await request('GET', `/guilds/${guildId}/roles`)

  let mod = roles.find(r => r.name === MOD_ROLE)
  if (mod) had(`role ${MOD_ROLE}`)
  else {
    mod = await request('POST', `/guilds/${guildId}/roles`, { name: MOD_ROLE, permissions: String(PERM.manageMessages | PERM.moderateMembers), mentionable: false })
    made(`role ${MOD_ROLE}`)
  }

  const find = (name, type) => channels.find(c => c.name === name && c.type === type)
  const ensure = async (spec, type, parent) => {
    const found = find(spec.name, type)
    if (found) { had(`#${spec.name}`); return { channel: found, fresh: false } }
    const channel = await request('POST', `/guilds/${guildId}/channels`, { name: spec.name, type, ...(spec.topic ? { topic: spec.topic } : {}), ...(parent ? { parent_id: parent } : {}) })
    channels.push(channel)
    made(`${type === TYPE.category ? 'category ' : '#'}${spec.name}`)
    return { channel, fresh: true }
  }

  for (const category of plan().categories) {
    const { channel: parent } = await ensure({ name: category.name }, TYPE.category)
    for (const spec of category.channels) {
      await step(`#${spec.name}`, async () => {
        const { channel, fresh } = await ensure(spec, TYPE.text, parent.id)
        if (!fresh) return
        if (spec.post) await request('POST', `/channels/${channel.id}/messages`, { content: spec.post })
        if (spec.readonly) {
          await request('PUT', `/channels/${channel.id}/permissions/${guildId}`, { type: 0, allow: '0', deny: String(PERM.sendMessages) })
          await request('PUT', `/channels/${channel.id}/permissions/${mod.id}`, { type: 0, allow: String(PERM.sendMessages), deny: '0' })
        }
      })
    }
  }

  let alertChannel = find(MOD_LOG, TYPE.text)
  if (alertChannel) had(`#${MOD_LOG}`)
  else {
    await step(`#${MOD_LOG}`, async () => {
      const staff = await request('POST', `/guilds/${guildId}/channels`, { name: 'STAFF', type: TYPE.category })
      alertChannel = await request('POST', `/guilds/${guildId}/channels`, {
        name: MOD_LOG, type: TYPE.text, parent_id: staff.id, topic: 'AutoMod alerts. Moderators only',
        permission_overwrites: [
          { id: guildId, type: 0, allow: '0', deny: String(PERM.viewChannel) },
          { id: mod.id, type: 0, allow: String(PERM.viewChannel | PERM.sendMessages), deny: '0' },
          { id: me.id, type: 1, allow: String(PERM.viewChannel | PERM.sendMessages), deny: '0' }
        ]
      })
      made(`#${MOD_LOG}`)
    })
  }

  const existing = await request('GET', `/guilds/${guildId}/auto-moderation/rules`)
  for (const rule of autoModRules(alertChannel && alertChannel.id)) {
    if (existing.some(r => r.name === rule.name)) { had(`AutoMod ${rule.name}`); continue }
    await step(`AutoMod ${rule.name}`, async () => {
      await request('POST', `/guilds/${guildId}/auto-moderation/rules`, rule)
      made(`AutoMod ${rule.name}`)
    })
  }
  return summary
}

async function main(argv, env) {
  const guildId = argv.find(a => /^\d{5,25}$/.test(a))
  const dry = argv.includes('--dry-run')
  if (!guildId) {
    process.stderr.write('Usage: node tools/setup-discord.js <server id> [--dry-run]\nIn Discord turn on Developer Mode, right-click your server and choose Copy Server ID.\n')
    return 1
  }
  if (!dry && !env.DISCORD_TOKEN) {
    process.stderr.write('Set DISCORD_TOKEN first (PowerShell: $env:DISCORD_TOKEN = "<bot token>"). The token is never printed or saved.\n')
    return 1
  }
  const log = line => process.stdout.write(line + '\n')
  const request = makeClient({ token: env.DISCORD_TOKEN, dry, log })
  let summary
  try {
    summary = await run({ request, guildId, log })
  } catch (e) {
    process.stderr.write(`Stopped: ${e.message}\n`)
    return 1
  }
  log(`${dry ? 'Would create' : 'Created'} ${summary.created.length}, kept ${summary.kept.length}, failed ${summary.failed.length}.`)
  for (const f of summary.failed) log(`  failed: ${f}`)
  return summary.failed.length ? 1 : 0
}

module.exports = { plan, autoModRules, patterns, makeClient, run, RULES }
if (require.main === module) main(process.argv.slice(2), process.env).then(code => { process.exitCode = code })
