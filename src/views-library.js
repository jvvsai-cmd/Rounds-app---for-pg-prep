// Library: curated and community resources with filters, saving, "useful" votes and sharing.
;(function () {
  const { h, hostOf } = window.UI
  const Lib = window.Library
  const LEVELS = ['MBBS', 'Intern', 'PG', 'Consultant', 'AYUSH']
  const ALWAYS_SHOWN = ['telegram', 'event']

  const today = () => new Date().toLocaleDateString('en-CA')
  const everything = app => [...Lib.resources, ...app.resources]

  function matches(app, r) {
    const f = app.libFilter
    const words = `${r.title} ${r.note} ${r.area} ${hostOf(r.url)}`.toLowerCase()
    const kindOk = f.kind === 'all' || (f.kind === 'saved' ? app.mine.saved.includes(r.id) : r.kind === f.kind)
    const upcoming = r.kind !== 'event' || r.date >= today()
    return kindOk && upcoming && (f.level === 'all' || r.audience.includes(f.level)) &&
      (f.area === 'all' || r.area === f.area || r.area === 'All specialities') && words.includes(f.q.trim().toLowerCase())
  }

  function visible(app) {
    const rows = everything(app).filter(r => matches(app, r))
    if (app.libFilter.kind === 'event') return rows.sort((a, b) => a.date.localeCompare(b.date))
    return rows.sort((a, b) => (app.votes[b.id] || 0) - (app.votes[a.id] || 0))
  }

  const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, text)

  function actions(app, r) {
    const voted = app.mine.voted.includes(r.id)
    const saved = app.mine.saved.includes(r.id)
    const count = app.votes[r.id] || 0
    return h('div', { class: 'actions' },
      r.url && link(r.url, 'Open'),
      h('button', { class: voted ? 'mini on' : 'mini', 'aria-pressed': String(voted), onclick: () => app.resourceAction(r.id, 'vote') }, count ? `Useful ${count}` : 'Useful'),
      h('button', { class: saved ? 'mini on' : 'mini', 'aria-pressed': String(saved), onclick: () => app.resourceAction(r.id, 'save') }, saved ? 'Saved' : 'Save'),
      r.url && h('button', { class: 'mini', onclick: () => app.share({ title: r.title, url: r.url }) }, 'Share'),
      r.addedBy && h('button', { class: 'mini', onclick: () => app.resourceAction(r.id, 'flag', 'Reported. Thank you.') }, 'Report'))
  }

  function resourceRow(app, r) {
    const by = r.addedBy ? ` · shared by ${window.UI.doctor(r.addedBy).name}` : ''
    const when = r.date ? ` · ${r.date}` : ''
    return h('article', { class: 'resource' },
      h('strong', null, r.title),
      h('small', null, `${Lib.kindLabels[r.kind]} · ${hostOf(r.url) || 'Textbook'} · ${r.area}${when}${by}`),
      r.note && h('p', null, r.note),
      actions(app, r))
  }

  function pathwayCards() {
    return [h('p', { class: 'muted' }, Lib.pathwayNote), Lib.pathways.map(p =>
      h('article', { class: 'card' }, h('h3', null, p.title),
        h('ol', { class: 'notes' }, p.steps.map(s => h('li', null, s))),
        h('div', { class: 'links' }, p.links.map(id => {
          const r = Lib.resources.find(x => x.id === id)
          return link(r.url, r.title)
        }))))]
  }

  function chips(app) {
    const counts = kind => everything(app).filter(r => r.kind === kind).length
    const kinds = Object.keys(Lib.kindLabels).filter(k => counts(k) > 0 || ALWAYS_SHOWN.includes(k))
    const options = [['all', 'All'], ...kinds.map(k => [k, Lib.kindLabels[k]]), ['saved', `Saved (${app.mine.saved.length})`], ['pathways', 'Pathways']]
    return h('div', { class: 'chips', role: 'tablist' }, options.map(([id, label]) =>
      h('button', { class: app.libFilter.kind === id ? 'chip on' : 'chip', onclick: () => app.setLibFilter({ kind: id }) }, label)))
  }

  function filters(app) {
    const f = app.libFilter
    const areas = [...new Set(everything(app).map(r => r.area))]
    const search = h('input', {
      id: 'lib-search', type: 'search', placeholder: 'Search resources', 'aria-label': 'Search resources', value: f.q,
      oninput: e => app.setLibFilter({ q: e.target.value })
    })
    const level = h('select', { 'aria-label': 'Level', onchange: e => app.setLibFilter({ level: e.target.value }) },
      h('option', { value: 'all' }, 'All levels'), LEVELS.map(l => h('option', { value: l, selected: f.level === l }, l)))
    const area = h('select', { 'aria-label': 'Speciality', onchange: e => app.setLibFilter({ area: e.target.value }) },
      h('option', { value: 'all' }, 'All specialities'), areas.map(a => h('option', { value: a, selected: f.area === a }, a)))
    return h('div', { class: 'filters' }, search, level, area)
  }

  function addForm(app) {
    const field = (id, label, extra = {}) => [h('label', { for: id }, label), h('input', { id, autocomplete: 'off', ...extra })]
    const kind = h('select', { id: 'res-kind', onchange: e => { document.getElementById('res-date-wrap').hidden = e.target.value !== 'event' } },
      Object.entries(Lib.kindLabels).filter(([k]) => k !== 'other').map(([k, label]) => h('option', { value: k }, label)))
    const levels = LEVELS.map(l => h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'res-level', value: l }), ` ${l}`))
    const submit = async event => {
      event.preventDefault()
      const value = id => document.getElementById(id).value
      const body = {
        title: value('res-title'), url: value('res-url'), kind: value('res-kind'), area: value('res-area'), note: value('res-note'),
        date: value('res-date'), audience: [...document.querySelectorAll('input[name=res-level]:checked')].map(c => c.value)
      }
      if (await app.addResource(body)) event.target.reset()
    }
    return h('details', { class: 'card' }, h('summary', null, 'Share a resource'),
      h('form', { class: 'stack', onsubmit: submit },
        field('res-title', 'Title', { required: true, maxlength: 120 }),
        field('res-url', 'Web address (https://...)', { type: 'url', required: true, maxlength: 300, placeholder: 'https://' }),
        h('label', { for: 'res-kind' }, 'Type'), kind,
        h('div', { id: 'res-date-wrap', hidden: true }, field('res-date', 'Event date', { type: 'date' })),
        field('res-area', 'Speciality', { value: window.Specialties.get(app.specialty).name, maxlength: 40 }),
        h('fieldset', null, h('legend', null, 'Useful for (leave empty for everyone)'), levels),
        field('res-note', 'One line on why it is useful', { maxlength: 200 }),
        h('p', { class: 'muted small' }, 'Share links to free or legitimately available material. Do not share pirated books or paid courses.'),
        h('button', { type: 'submit', class: 'primary' }, 'Share')))
  }

  function library(app) {
    const kind = app.libFilter.kind
    const rows = visible(app)
    const empty = kind === 'saved' ? 'Nothing saved yet. Tap Save on any resource.'
      : kind === 'event' ? 'No upcoming events. Share a conference or CME with its date.'
        : kind === 'telegram' ? 'No Telegram channels yet. Share the ones you find useful.' : 'Nothing matches. Try another filter.'
    return [
      h('h2', null, 'Library'), filters(app), chips(app),
      kind === 'pathways' ? (app.specialty === 'ortho' ? pathwayCards() : h('p', { class: 'muted' }, 'Career pathways for this speciality are not written yet.')) : [addForm(app), rows.length ? rows.map(r => resourceRow(app, r)) : h('p', { class: 'muted' }, empty)]
    ]
  }

  window.Views = { ...window.Views, library }
})()
