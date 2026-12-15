// Learn > Papers and Learn > Guide. Reads src/guide.js. Papers are links only.
;(function () {
  const { h } = window.UI
  const G = window.Guide
  const S = window.Syllabus
  const ext = (url, text) => h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, text)

  function guide(app) {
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

  function papers(app) {
    return [
      window.Views.bankPane(app),
      h('details', { class: 'card fold' },
        h('summary', null, h('strong', null, 'Find full papers')),
        h('p', { class: 'muted small' }, 'Past papers belong to the universities, so nothing is copied here. Each line opens the official site or a search. Papers are often behind a student login, so ask your department or seniors as well.'),
        h('ul', { class: 'plain' }, G.universities.map(u => h('li', null,
          h('strong', null, u.short), h('small', { class: 'muted' }, ` ${u.state}`),
          h('span', { class: 'links' }, u.site ? ext(u.site, 'Official site') : null, ext(u.search, 'Search papers'))))),
        h('h4', null, 'Open collections from other universities'),
        h('ul', { class: 'plain' }, G.openPapers.map(p => h('li', null, ext(p.url, p.title), h('small', { class: 'muted' }, p.note)))),
        h('button', { class: 'wide', onclick: () => app.openLibrary({ kind: 'exam' }) }, 'Find or share a paper in the Library')),
      h('details', { class: 'card fold' },
        h('summary', null, h('strong', null, 'Which topics go with which paper')),
        h('p', { class: 'muted small' }, 'A rough guide. Universities differ, so check your own syllabus.'),
        G.paperMap.map(p => [h('h4', null, p.title),
          h('div', { class: 'chips wrap' }, p.subjects.map(id => S.subjects.find(s => s.id === id)).filter(Boolean).map(s =>
            h('button', { class: 'chip', onclick: () => app.openSubject(s.id) }, s.title)))]))
    ]
  }

  window.Views = { ...window.Views, guidePane: guide, papersPane: papers }
})()
