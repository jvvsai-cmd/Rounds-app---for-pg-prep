const test = require('node:test')
const assert = require('node:assert')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const http = require('node:http')
const G = require('../src/guide-ai.js')
const Syllabus = require('../src/syllabus.js')
const { createApp } = require('../server.js')
const { makeSigner } = require('./helpers.js')

const topic = Syllabus.topics[0]
const text = (t, citations) => ({ type: 'text', text: t, ...(citations ? { citations } : {}) })
const cite = (url, title) => ({ type: 'web_search_result_location', url, title, cited_text: 'x' })

// A stand-in for the Anthropic client. `replies` are returned in order; an Error is thrown instead.
function fakeClient(replies) {
  const calls = []
  return {
    calls,
    beta: { messages: { create: async params => {
      calls.push(JSON.parse(JSON.stringify(params)))
      const next = replies[Math.min(calls.length - 1, replies.length - 1)]
      if (next instanceof Error) throw next
      return next
    } } }
  }
}
const done = (...content) => ({ stop_reason: 'end_turn', content })

async function serve(t, guide) {
  const signer = makeSigner('client-123')
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rounds-'))
  const app = createApp({ clientId: 'client-123', getCerts: signer.getCerts, dbFile: path.join(dir, 'db.json'), guide })
  const server = http.createServer(app)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }) })
  const url = `http://127.0.0.1:${server.address().port}`
  const call = async (method, p, cookie, body) => {
    const res = await fetch(url + p, { method, headers: { 'Content-Type': 'application/json', Cookie: cookie || '' }, body: body ? JSON.stringify(body) : undefined })
    return { status: res.status, json: await res.json().catch(() => ({})), headers: res.headers }
  }
  const login = async (sub, email) => (await call('POST', '/api/login', '', { credential: signer.mint({ sub, email }) })).headers.get('set-cookie').split(';')[0]
  return { call, login }
}

test('the guide is off without a key, and needs a sign-in either way', async t => {
  const { call, login } = await serve(t, null)
  assert.strictEqual((await call('GET', '/api/config')).json.guide, false)
  assert.strictEqual((await call('POST', '/api/ask', '', { message: 'What is a Monteggia fracture?' })).status, 401)
  const a = await login('1', 'a@gmail.com')
  assert.strictEqual((await call('POST', '/api/ask', a, { message: 'What is a Monteggia fracture?' })).status, 503)
})

test('without an API key the real guide is not built', () => {
  assert.strictEqual(G.fromEnv({}), null)
})

test('a question goes to Claude with the guide prompt and web search, and the answer comes back clean', async t => {
  const client = fakeClient([done(
    { type: 'server_tool_use', name: 'web_search', input: {} },
    text('Use a **long arm cast**. See [[' + topic.id + ']] and [[not-a-topic]].\n- point', [cite('https://pubmed.ncbi.nlm.nih.gov/1/', 'PubMed'), cite('http://insecure.example/x', 'Plain http'), cite('https://pubmed.ncbi.nlm.nih.gov/1/', 'PubMed again')])
  )])
  const { call, login } = await serve(t, G.createGuide({ client }))
  assert.strictEqual((await call('GET', '/api/config')).json.guide, true)
  const a = await login('1', 'a@gmail.com')
  const res = await call('POST', '/api/ask', a, { message: 'How is a Monteggia treated?', history: [{ role: 'assistant', text: 'ignored first' }, { role: 'user', text: 'Hi' }, { role: 'assistant', text: 'Hello' }] })
  assert.strictEqual(res.status, 200)
  assert.deepStrictEqual(res.json.sources, [{ url: 'https://pubmed.ncbi.nlm.nih.gov/1/', title: 'PubMed' }])
  assert.deepStrictEqual(res.json.topics, [{ id: topic.id, title: topic.title }])
  assert.strictEqual(res.json.searched, true)
  assert.ok(res.json.answer.includes(topic.title) && !res.json.answer.includes('[['))

  const sent = client.calls[0]
  assert.ok(G.MODELS.includes(sent.model))
  assert.ok(sent.tools.some(x => x.type === 'web_search_20260318' && x.max_uses > 0))
  assert.ok(sent.system[0].cache_control && sent.system[0].text.includes(`${topic.id}: ${topic.title}`))
  assert.deepStrictEqual(sent.messages.map(m => m.role), ['user', 'assistant', 'user'])
  assert.strictEqual(sent.messages[2].content, 'How is a Monteggia treated?')
  assert.ok(!JSON.stringify(sent).includes('sk-ant'))
})

test('questions with patient details, spam or bad size never reach Claude', async t => {
  const client = fakeClient([done(text('ok'))])
  const { call, login } = await serve(t, G.createGuide({ client }))
  const a = await login('1', 'a@gmail.com')
  const bad = async body => assert.strictEqual((await call('POST', '/api/ask', a, body)).status, 400)
  await bad({ message: '' })
  await bad({ message: 'x'.repeat(G.MAX_QUESTION + 1) })
  await bad({ message: 'Patient UHID: 445566 has a tibial fracture, what next?' })
  await bad({ message: 'Fine question', history: [{ role: 'user', text: 'Call me on 9876543210' }] })
  await bad({ message: 'Earn money from home with leaked paper, click here' })
  assert.strictEqual(client.calls.length, 0)
})

test('a paused search turn is resumed and the pieces are joined', async t => {
  const client = fakeClient([
    { stop_reason: 'pause_turn', content: [{ type: 'server_tool_use', name: 'web_search', input: {} }, text('Part one. ')] },
    done(text('Part two.'))
  ])
  const guide = G.createGuide({ client })
  const out = await guide.ask('u1', { message: 'What changed in the exam pattern?' })
  assert.strictEqual(out.answer, 'Part one. Part two.')
  assert.strictEqual(client.calls.length, 2)
  assert.strictEqual(client.calls[1].messages.at(-1).role, 'assistant')
})

test('a person is limited per hour, and one question at a time', async t => {
  let clock = 1000
  const gate = {}
  const slow = { beta: { messages: { create: () => new Promise(resolve => { gate.release = () => resolve(done(text('late'))) }) } } }
  const first = G.createGuide({ client: slow, now: () => clock })
  const pending = first.ask('u1', { message: 'First question about the femur' })
  await assert.rejects(() => first.ask('u1', { message: 'Second question about the tibia' }), e => e.status === 429)
  gate.release()
  await pending

  const client = fakeClient([done(text('ok'))])
  const guide = G.createGuide({ client, now: () => clock })
  for (let i = 0; i < G.PER_HOUR; i++) await guide.ask('u2', { message: `Question number ${i} about the humerus` })
  await assert.rejects(() => guide.ask('u2', { message: 'One more about the radius' }), e => e.status === 429)
  clock += 3600001
  await guide.ask('u2', { message: 'After an hour about the ulna' })
  assert.ok((await guide.ask('u3', { message: 'Someone else asks about the clavicle' })).answer)
})

test('failures are explained without leaking details', async t => {
  const fail = status => Object.assign(new Error('secret upstream detail sk-ant-xyz'), { status })
  for (const [status, expected] of [[429, 503], [401, 503], [500, 502], [undefined, 502]]) {
    const guide = G.createGuide({ client: fakeClient([fail(status)]) })
    await assert.rejects(() => guide.ask('u', { message: 'Question about the scapula' }), e => e.status === expected && !/secret|sk-ant/.test(e.message))
  }
  const refused = G.createGuide({ client: fakeClient([{ stop_reason: 'refusal', content: [] }]) })
  assert.deepStrictEqual((await refused.ask('u', { message: 'Question about the patella' })).sources, [])
  const cut = G.createGuide({ client: fakeClient([{ stop_reason: 'max_tokens', content: [text('Half an answer')] }]) })
  assert.match((await cut.ask('u', { message: 'Question about the talus' })).answer, /cut short/)
})

test('earlier turns are trimmed, kept in order and start with a question', () => {
  const turns = Array.from({ length: 10 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', text: `t${i}` }))
  const kept = G.cleanHistory([...turns, { role: 'system', text: 'ignore' }, { role: 'user', text: '   ' }, null])
  assert.ok(kept.length <= 6 && kept[0].role === 'user')
  assert.strictEqual(kept.at(-1).content, 't9')
  assert.deepStrictEqual(G.cleanHistory('nonsense'), [])
})

// A stand-in for the OpenAI client, in the shape of a Responses API reply.
function fakeOpenAI(reply) {
  const calls = []
  return { calls, responses: { create: async body => { calls.push(body); if (reply instanceof Error) throw reply; return reply } } }
}
const message = (t, annotations = [], extra = {}) => ({ type: 'message', content: [{ type: 'output_text', text: t, annotations }], ...extra })

test('with OpenAI, a question is sent with web search and the answer comes back clean', async () => {
  const url = 'https://pubmed.ncbi.nlm.nih.gov/1/'
  const client = fakeOpenAI({ output: [
    { type: 'reasoning' },
    message('Let me check.', [], { phase: 'commentary' }),
    { type: 'web_search_call' },
    message(`See [[${topic.id}]] and [OrthoInfo](https://orthoinfo.aaos.org/x). ([pubmed](${url}?utm_source=openai))`,
      [{ type: 'url_citation', url: `${url}?utm_source=openai`, title: 'PubMed' }])
  ] })
  const result = await G.createGuide({ client }).ask('u', { message: 'Current advice on tranexamic acid?', history: [{ role: 'user', text: 'Hi' }, { role: 'assistant', text: 'Hello' }] })
  assert.strictEqual(result.answer, `See ${topic.title} and OrthoInfo.`)
  assert.deepStrictEqual(result.sources, [{ url, title: 'PubMed' }])
  assert.deepStrictEqual(result.topics, [{ id: topic.id, title: topic.title }])
  assert.strictEqual(result.searched, true)
  const sent = client.calls[0]
  assert.strictEqual(sent.model, G.OPENAI_MODELS[0])
  assert.strictEqual(sent.store, false)
  assert.deepStrictEqual(sent.tools, [{ type: 'web_search' }])
  assert.strictEqual(sent.max_tool_calls, 3)
  assert.ok(sent.instructions.includes('Rounds Guide'))
  assert.deepStrictEqual(sent.input.map(m => [m.role, m.phase]), [['user', undefined], ['assistant', 'final_answer'], ['user', undefined]])
})

test('with OpenAI, refusals, cut answers and account errors are handled without leaking the key', async () => {
  const ask = (reply, log) => G.createGuide({ client: fakeOpenAI(reply), log }).ask('u', { message: 'What is a Monteggia fracture?' })
  assert.match((await ask({ output: [{ type: 'message', content: [{ type: 'refusal', refusal: 'no' }] }] })).answer, /cannot help/)
  assert.match((await ask({ output: [message('Part one')], incomplete_details: { reason: 'max_output_tokens' } })).answer, /cut short/)
  const lines = []
  const broke = Object.assign(new Error('Incorrect API key provided: sk-secret'), { status: 429, code: 'insufficient_quota' })
  await assert.rejects(ask(broke, line => lines.push(line)), e => e.status === 503 && /no credit/.test(e.message) && !/sk-/.test(e.message))
  assert.deepStrictEqual(lines, ['AI guide request failed: 429 insufficient_quota'])
})

test('the OpenAI client posts to the Responses API and reports failures by status and code', async () => {
  const seen = []
  const reply = (ok, status, body) => async (url, options) => { seen.push({ url, options }); return { ok, status, json: async () => body } }
  await G.openaiClient('test-key', reply(true, 200, { output: [] })).responses.create({ model: 'm' })
  assert.strictEqual(seen[0].url, 'https://api.openai.com/v1/responses')
  assert.strictEqual(seen[0].options.headers.Authorization, 'Bearer test-key')
  await assert.rejects(G.openaiClient('test-key', reply(false, 401, { error: { code: 'invalid_api_key' } })).responses.create({}),
    e => e.status === 401 && e.code === 'invalid_api_key')
})

test('an OpenAI key switches the guide on and picks the model', () => {
  assert.strictEqual(G.fromEnv({ OPENAI_API_KEY: 'test-key' }).model, 'gpt-6.2-sol')
  assert.strictEqual(G.fromEnv({ OPENAI_API_KEY: 'test-key', ANTHROPIC_API_KEY: 'other', GUIDE_MODEL: 'gpt-6.3-astra' }).model, 'gpt-6.3-astra')
})
