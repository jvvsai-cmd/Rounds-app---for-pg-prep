const test = require('node:test')
const assert = require('node:assert')

// Just enough of the page to draw the Ask tab and tap its links.
const h = (tag, props, ...children) => ({ tag, props: props || {}, children: children.flat(Infinity).filter(Boolean), value: '', hidden: Boolean(props && props.hidden) })
global.window = { UI: { h }, Logic: require('../src/logic.js'), Specialties: require('../src/specialties.js') }
require('../src/views-ask.js')

const all = node => (Array.isArray(node) ? node.flatMap(all) : node && node.tag ? [node, ...node.children.flatMap(all)] : [])

async function tap(t, question, clipboard) {
  const copied = []
  const notes = []
  const before = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: clipboard === undefined ? { writeText: async s => { copied.push(s) } } : clipboard } })
  t.after(() => { if (before) Object.defineProperty(globalThis, 'navigator', before); else delete globalThis.navigator })
  const els = all(window.Views.ask({ guideOn: false, askDraft: '', notify: n => notes.push(n) }))
  const [input, fallback] = els.filter(e => e.tag === 'textarea')
  input.value = question
  let stopped = false
  const link = els.find(e => e.tag === 'a')
  link.props.onclick({ preventDefault: () => { stopped = true } })
  await new Promise(resolve => setImmediate(resolve))
  return { copied, notes, stopped, fallback, links: els.filter(e => e.tag === 'a').map(e => e.props.href) }
}

test('without a key, the question is copied with study instructions and the free service opens', async t => {
  const r = await tap(t, 'What is a Monteggia fracture?')
  assert.deepStrictEqual(r.links, ['https://chatgpt.com/', 'https://gemini.google.com/app'])
  assert.strictEqual(r.stopped, false)
  assert.match(r.copied[0], /orthopaedic[\s\S]*My question: What is a Monteggia fracture\?$/)
})

test('patient identifiers and empty questions are neither copied nor sent', async t => {
  for (const question of ['', 'MRN 4456712 has a fracture, what next?']) {
    const r = await tap(t, question)
    assert.strictEqual(r.stopped, true)
    assert.deepStrictEqual(r.copied, [])
    assert.ok(r.notes[0])
  }
})

test('if copying is not possible, the prompt is shown to copy by hand', async t => {
  const r = await tap(t, 'What is a Monteggia fracture?', null)
  assert.strictEqual(r.fallback.hidden, false)
  assert.match(r.fallback.value, /Monteggia/)
})
