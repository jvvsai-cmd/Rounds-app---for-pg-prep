// Learn > Papers and Learn > Guide. Reads src/guide.js and src/past-papers.js.
;(function () {
  const { h } = window.UI
  const G = window.Guide
  const S = window.Syllabus
  const ext = (url, text) => h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, text)

  function guide(app) {
    // Only the general thesis steps carry over. The rest was written for Orthopaedics.
    if (app.specialty !== 'ortho') {
      const thesis = G.guide.find(s => s.id === 'thesis')
      return [
        h('p', { class: 'muted' }, `Exam tips, training plan and careers for ${window.Specialties.get(app.specialty).name} are not written yet.`),
        h('details', { class: 'card fold' }, h('summary', null, h('strong', null, thesis.title)),
          h('ol', { class: 'notes steps' }, thesis.steps.filter(([head]) => head !== 'Write the protocol').map(([head, text]) => h('li', null, h('strong', null, head + '. '), text)))),
        h('p', { class: 'muted small' }, 'General advice. Confirm dates and format with your university or NBEMS notice.')
      ]
    }
    return [
      h('p', { class: 'muted' }, 'Thesis, exam tips, training plan and careers. Written for residents, and useful to anyone who teaches them.'),
      G.guide.map(section => h('details', { class: 'card fold' },
        h('summary', null, h('strong', null, section.title)),
        h('p', { class: 'muted' }, section.lead),
        h('ol', { class: 'notes steps' }, section.steps.map(([head, text]) => h('li', null, h('strong', null, head + '. '), text))),
        section.facts && [h('h3', null, 'Official rules to check'), h('ul', { class: 'notes' }, section.facts.map(f => h('li', null, f)))])),
      h('button', { class: 'wide', onclick: () => app.openLibrary({ kind: 'career' }) }, 'Careers and abroad options in the Library'),
      h('p', { class: 'muted small' }, 'Guidance, not rules. Dates, fees and formats change. Confirm with your university or NBEMS notice.')
    ]
  }

  const univName = id => (G.universities.find(u => u.id === id) || { short: 'University not stated' }).short

  // Typed past papers, newest year first. Orthopaedics Paper III only, for now.
  function pastPapers(app) {
    const list = window.PastPapers.papers
    const years = [...new Set(list.map(p => p.year))]
    const count = list.reduce((n, p) => n + p.questions.length, 0)
    return [
      h('h3', null, 'Paper III question papers'),
      h('p', { class: 'muted small' }, `Elective (cold) orthopaedics: ${list.length} papers, ${count} questions, typed as printed. Tap a paper to open it, then a topic to study it.`),
      years.map(year => [
        h('h4', null, year ? String(year) : 'Year not shown'),
        list.filter(p => p.year === year).map(p => h('details', { class: 'card fold' },
          h('summary', null, h('strong', null, `${univName(p.univ)} · ${p.session}`)),
          p.note && h('p', { class: 'muted small' }, p.note),
          h('ol', { class: 'notes steps' }, p.questions.map(([id, text]) => {
            const topic = S.topics.find(t => t.id === id)
            return h('li', null, text, topic && h('div', null, h('button', { class: 'mini', onclick: () => app.openTopic(topic.id) }, topic.title)))
          }))))
      ])
    ]
  }

  function papers(app) {
    const ortho = app.specialty === 'ortho'
    const degree = window.Specialties.get(app.specialty).degree
    const searchFor = u => (ortho ? u.search : `https://www.google.com/search?q=${encodeURIComponent(`${u.short} ${degree} previous question papers`)}`)
    return [
      ortho && pastPapers(app),
      ortho && h('h3', null, 'Added by residents'),
      window.Views.bankPane(app),
      h('details', { class: 'card fold' },
        h('summary', null, h('strong', null, 'Find full papers')),
        h('p', { class: 'muted small' }, 'Past papers belong to the universities. Each line opens the official site or a search. Papers are often behind a student login, so ask your department or seniors as well.'),
        h('ul', { class: 'plain' }, G.universities.map(u => h('li', null,
          h('strong', null, u.short), h('small', { class: 'muted' }, ` ${u.state}`),
          h('span', { class: 'links' }, u.site ? ext(u.site, 'Official site') : null, ext(searchFor(u), 'Search papers'))))),
        ortho && h('h4', null, 'Open collections from other universities'),
        ortho && h('ul', { class: 'plain' }, G.openPapers.map(p => h('li', null, ext(p.url, p.title), h('small', { class: 'muted' }, p.note)))),
        h('button', { class: 'wide', onclick: () => app.openLibrary({ kind: 'exam' }) }, 'Find or share a paper in the Library')),
      h('details', { class: 'card fold' },
        h('summary', null, h('strong', null, 'Which topics go with which paper')),
        h('p', { class: 'muted small' }, 'A rough guide. Universities differ, so check your own syllabus.'),
        window.Specialties.papersOf(app.specialty).map(p => [h('h4', null, p.title),
          h('div', { class: 'chips wrap' }, p.subjects.map(id => S.subjects.find(s => s.id === id)).filter(Boolean).map(s =>
            h('button', { class: 'chip', onclick: () => app.openSubject(s.id) }, s.title))),
          p.topics && [h('p', { class: 'muted small' }, 'Also asked in this paper:'),
            h('div', { class: 'chips wrap' }, p.topics.map(id => S.topics.find(t => t.id === id)).filter(Boolean).map(t =>
              h('button', { class: 'chip', onclick: () => app.openTopic(t.id) }, t.title)))]]))
    ]
  }

  window.Views = { ...window.Views, guidePane: guide, papersPane: papers }
})()
