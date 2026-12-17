// The previous-year question bank: only questions residents remember from real exams, listed year by year.
// Our own exam-style practice questions are not shown here, because they were never asked in a paper.
;(function () {
  const { h } = window.UI
  const G = window.Guide
  const S = window.Syllabus

  const UNIV_LABEL = { ...Object.fromEntries(G.universities.map(u => [u.id, u.short])), other: 'Other' }
  const PAPER_LABEL = { ...Object.fromEntries(G.paperMap.map(p => [p.id, p.title.split(':')[0]])), other: 'Other paper' }
  const KIND_LABEL = { essay: 'Essay', short: 'Short note', viva: 'Viva', spotter: 'Spotter' }
  const MAX_SHOWN = 100
  const topicOf = id => S.topics.find(t => t.id === id)
  const asked = q => q.seen.map(s => `${UNIV_LABEL[s.univ]} ${s.year}`).join(' · ')

  // Used on a topic page, where the year is not the heading.
  function sharedCard(app, q) {
    return h('section', { class: 'card' },
      h('p', { class: 'question' }, q.text),
      h('small', { class: 'muted' }, `${KIND_LABEL[q.kind]} · ${asked(q)}`),
      h('div', { class: 'actions' },
        h('button', { class: 'mini', onclick: () => app.addQuestion({ topic: q.topic, text: q.text, kind: q.kind }) }, 'Asked in my exam too'),
        h('button', { class: 'mini', onclick: () => app.flagQuestion(q.id) }, 'Report')))
  }

  // Used on the Papers page: one entry for one question in one exam.
  function entryCard(app, e) {
    const { q, s } = e
    const topic = topicOf(q.topic)
    const others = q.seen.filter(x => x !== s).map(x => `${UNIV_LABEL[x.univ]} ${x.year}`)
    return h('section', { class: 'card' },
      h('p', { class: 'question' }, q.text),
      h('small', { class: 'muted' }, [UNIV_LABEL[s.univ], PAPER_LABEL[s.paper], KIND_LABEL[q.kind]].join(' · ')),
      others.length > 0 && h('small', { class: 'muted' }, 'Also asked: ' + others.join(' · ')),
      h('div', { class: 'actions' },
        topic && h('button', { class: 'mini', onclick: () => app.openTopic(topic.id) }, topic.title),
        h('button', { class: 'mini', onclick: () => app.addQuestion({ topic: q.topic, text: q.text, kind: q.kind }) }, 'Asked in my exam too'),
        h('button', { class: 'mini', onclick: () => app.flagQuestion(q.id) }, 'Report')))
  }

  function select(app, key, label, options) {
    return h('select', { 'aria-label': label, onchange: e => app.setBankFilter({ [key]: e.target.value }) },
      options.map(([id, text]) => h('option', { value: id, selected: app.bankFilter[key] === id }, text)))
  }

  function bankPane(app) {
    const f = app.bankFilter
    const subjectOf = id => (topicOf(id) || {}).subject
    const entries = []
    const mine = app.pyq.filter(q => window.Specialties.specialtyOf(q.topic) === app.specialty)
    for (const q of mine) {
      if (f.subject !== 'all' && subjectOf(q.topic) !== f.subject) continue
      for (const s of q.seen) {
        if ((f.univ === 'all' || s.univ === f.univ) && (f.paper === 'all' || s.paper === f.paper)) entries.push({ q, s })
      }
    }
    entries.sort((a, b) => b.s.year - a.s.year || UNIV_LABEL[a.s.univ].localeCompare(UNIV_LABEL[b.s.univ]))
    const shown = entries.slice(0, MAX_SHOWN)
    const years = [...new Set(shown.map(e => e.s.year))]
    return [
      h('div', { class: 'row' },
        h('p', { class: 'muted small' }, 'Real questions that residents remember, year by year. Nothing here is made up.'),
        h('button', { class: 'primary', onclick: () => app.addQuestion({}) }, 'Add a question')),
      h('div', { class: 'filters' },
        select(app, 'univ', 'University', [['all', 'All universities'], ...G.universities.map(u => [u.id, u.short]), ['other', 'Other']]),
        select(app, 'paper', 'Paper', [['all', 'All papers'], ...window.Specialties.papersOf(app.specialty).map(p => [p.id, p.title.split(':')[0]])]),
        select(app, 'subject', 'Subject', [['all', 'All subjects'], ...window.Specialties.subjectsOf(app.specialty).map(s => [s.id, s.title])])),
      years.length
        ? years.map(year => {
          const list = shown.filter(e => e.s.year === year)
          return [h('h3', null, `${year} · ${list.length} question${list.length === 1 ? '' : 's'}`), list.map(e => entryCard(app, e))]
        })
        : h('div', { class: 'card empty' },
          h('strong', null, mine.length ? 'No questions match these filters.' : 'No questions here yet.'),
          h('p', { class: 'muted' }, mine.length ? 'Try another university, paper or subject.' : 'Questions appear here when residents add them, grouped by the year of the exam. Add one you remember, with the university and year.')),
      entries.length > MAX_SHOWN && h('p', { class: 'muted small' }, `Showing the latest ${MAX_SHOWN} of ${entries.length}. Use the filters to narrow down.`)
    ]
  }

  // On a topic page: only what was really asked.
  function topicQuestions(app, topic) {
    const shared = app.pyq.filter(q => q.topic === topic.id)
    const past = window.PastPapers.papers.flatMap(p => p.questions.filter(([id]) => id === topic.id).map(([, text]) => ({ p, text })))
    if (!shared.length && !past.length) return null
    return [
      h('h3', null, 'Asked in exams'),
      past.length > 0 && h('section', { class: 'card' },
        h('ul', { class: 'notes' }, past.map(({ p, text }) => h('li', null, text,
          h('small', { class: 'muted' }, ` ${UNIV_LABEL[p.univ] || 'University not stated'}${p.year ? ' · ' + p.session + ' ' + p.year : ''}`))))),
      shared.map(q => sharedCard(app, q))
    ]
  }

  window.Views = { ...window.Views, bankPane, topicQuestions }
  window.BankLabels = { UNIV_LABEL, PAPER_LABEL, KIND_LABEL }
})()
