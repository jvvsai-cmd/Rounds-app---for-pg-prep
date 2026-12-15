// Discuss: cases, clinical dilemmas and career dilemmas shared between doctors.
;(function () {
  const { h, doctor, avatar, timeAgo, replyForm } = window.UI
  const KIND_LABELS = { case: 'Case', dilemma: 'Dilemma', career: 'Career' }
  const EXTRA_AREAS = ['Careers', 'Exams', 'General']

  function chips(app) {
    const options = [['all', 'All'], ...Object.entries(KIND_LABELS)]
    return h('div', { class: 'chips' }, options.map(([id, label]) =>
      h('button', { class: app.caseFilter === id ? 'chip on' : 'chip', onclick: () => app.setCaseFilter(id) }, label)))
  }

  function newPost(app) {
    const field = (id, label, extra = {}) => [h('label', { for: id }, label), h('input', { id, autocomplete: 'off', ...extra })]
    const kind = h('select', { id: 'case-kind' }, Object.entries(KIND_LABELS).map(([k, label]) => h('option', { value: k }, label)))
    const area = h('select', { id: 'case-area' }, [...window.Content.areas, ...EXTRA_AREAS].map(a => h('option', null, a)))
    const summary = h('textarea', {
      id: 'case-summary', required: true, maxlength: 2000, 'aria-label': 'Details',
      placeholder: 'Presentation, findings, and your question. Use an age range. Never include names, dates or record numbers.'
    })
    const submit = async event => {
      event.preventDefault()
      const body = { kind: kind.value, area: area.value, title: document.getElementById('case-title').value, summary: summary.value }
      if (await app.postCase(body)) event.target.reset()
    }
    return h('details', { class: 'card' }, h('summary', null, 'Start a discussion'),
      h('form', { class: 'stack', onsubmit: submit },
        h('label', { for: 'case-kind' }, 'Type'), kind, h('label', { for: 'case-area' }, 'Subject'), area,
        field('case-title', 'Title', { required: true, maxlength: 120 }), summary,
        h('button', { type: 'submit', class: 'primary' }, 'Post')))
  }

  function commentList(c) {
    return c.comments.map(m => h('div', { class: 'comment' },
      h('strong', null, doctor(m.author).name), ' ', h('small', null, timeAgo(m.at)), h('p', null, m.text)))
  }

  function caseCard(app, c) {
    const open = app.focusCase === c.id
    return h('details', { class: 'card case', open, id: `case-${c.id}` },
      h('summary', null,
        h('span', { class: 'tag' }, KIND_LABELS[c.kind]), ' ', h('span', { class: 'tag' }, c.area),
        h('strong', { class: 'case-title' }, c.title),
        h('small', null, `${doctor(c.author).name} · ${timeAgo(c.at)} · ${c.comments.length} replies`)),
      h('p', { class: 'body' }, c.summary),
      commentList(c),
      replyForm(`reply-${c.id}`, 'Add your reply', 'Reply', text => app.commentCase(c.id, text)),
      h('button', { class: 'mini', onclick: () => app.share({ title: c.title, url: `#/discuss/${c.id}` }) }, 'Share'))
  }

  // Points to the Discord server when the owner has set an invite. Hidden otherwise.
  function community(app) {
    if (!app.discordInvite) return null
    return h('section', { class: 'card' }, h('h3', null, 'Join the community on Discord'),
      h('p', { class: 'muted' }, 'Channels for every subject, exam and thesis help, and shared resources. No patient details, no ads.'),
      h('a', { class: 'button primary', href: app.discordInvite, target: '_blank', rel: 'noopener noreferrer' }, 'Open Discord'))
  }

  function discuss(app) {
    const rows = app.cases.filter(c => app.caseFilter === 'all' || c.kind === app.caseFilter)
    return [
      chips(app), community(app), newPost(app),
      rows.length ? rows.map(c => caseCard(app, c)) : h('p', { class: 'muted' }, 'No discussions here yet. Start one.')
    ]
  }

  window.Views = { ...window.Views, discuss }
})()
