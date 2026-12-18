// A small floating window with the typed past papers. It stays on every screen of the app,
// so you can keep a paper beside the notes you are reading. It can be open, minimised to its
// title bar, or closed down to a small "Past papers" tab. The choice is remembered. Tapping
// outside the open window minimises it.
;(function () {
  const { h } = window.UI
  const KEY = 'rounds.papers-dock'
  const MODES = ['open', 'min', 'closed']

  let app = null, root = null
  let mode = 'closed', paperId = null

  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {}
    if (MODES.includes(saved.mode)) mode = saved.mode
    paperId = saved.paperId || null
  } catch {}

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ mode, paperId })) } catch {} }
  const univ = id => (window.Guide.universities.find(u => u.id === id) || { short: 'University not stated' }).short
  const yearOf = p => (p.year ? String(p.year) : 'Year not shown')
  const current = () => window.PastPapers.papers.find(p => p.id === paperId) || window.PastPapers.papers[0]

  function set(next) { mode = next; save(); draw() }

  function pick(id) { paperId = id; save(); draw() }

  function body() {
    const list = window.PastPapers.papers
    const years = [...new Set(list.map(p => p.year))]
    const p = current()
    return h('div', { class: 'papers-body' },
      h('select', { 'aria-label': 'Choose a paper', onchange: e => pick(e.target.value) },
        years.map(y => h('optgroup', { label: y ? String(y) : 'Year not shown' },
          list.filter(q => q.year === y).map(q => h('option', { value: q.id, selected: q.id === p.id }, `${univ(q.univ)} · ${q.session}`))))),
      p.note && h('p', { class: 'muted small' }, p.note),
      h('ol', { class: 'notes steps' }, p.questions.map(([id, text]) => {
        const topic = window.Syllabus.topics.find(t => t.id === id)
        return h('li', null, text, topic && h('div', null, h('button', { type: 'button', class: 'mini', onclick: () => app.openTopic(topic.id) }, topic.title)))
      })))
  }

  function draw() {
    root.className = mode
    if (mode === 'closed') {
      root.replaceChildren(h('button', { type: 'button', class: 'papers-tab', onclick: () => set('open'), 'aria-label': 'Open past question papers' }, 'Past papers'))
      return
    }
    const p = current()
    root.replaceChildren(...[
      h('div', { class: 'papers-bar' },
        h('span', { class: 'papers-title' }, mode === 'min' ? `${yearOf(p)} · ${univ(p.univ)} · ${p.session}` : 'Past papers'),
        h('button', { type: 'button', onclick: () => set(mode === 'open' ? 'min' : 'open'), 'aria-expanded': String(mode === 'open'), 'aria-label': mode === 'open' ? 'Minimise' : 'Expand' }, mode === 'open' ? 'Minimise' : 'Expand'),
        h('button', { type: 'button', onclick: () => set('closed'), 'aria-label': 'Close past papers' }, 'Close')),
      mode === 'open' && body()].filter(Boolean))
  }

  // Called on every screen change. Only shows or hides the window, so the paper you are
  // reading keeps its place while you move around the app.
  function refresh() {
    if (!root) {
      root = h('aside', { id: 'papers', 'aria-label': 'Past question papers' })
      document.body.append(root)
      // Tapping anywhere outside the open window tucks it away to its title bar.
      document.addEventListener('pointerdown', e => { if (mode === 'open' && !root.hidden && !root.contains(e.target)) set('min') })
      draw()
    }
    root.hidden = !(app && app.me && app.specialty === 'ortho')
  }

  function hide() { if (root) root.hidden = true }

  window.PapersDock = { init(a) { app = a }, refresh, hide }
})()
