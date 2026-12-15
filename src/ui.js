// DOM helpers. User text is only ever added as text nodes, never as HTML.
;(function () {
  function h(tag, props, ...children) {
    const el = document.createElement(tag)
    for (const [key, value] of Object.entries(props || {})) {
      if (value === null || value === undefined || value === false) continue
      if (key.startsWith('on')) el.addEventListener(key.slice(2), value)
      else el.setAttribute(key, value === true ? '' : value)
    }
    el.append(...children.flat(Infinity).filter(c => c !== null && c !== undefined && c !== false))
    return el
  }

  // Real accounts the server told us about, by id.
  const people = {}
  const PALETTE = ['#0f766e', '#b45309', '#7c3aed', '#be123c', '#1d4ed8', '#4d7c0f', '#0e7490']
  const colourFor = id => PALETTE[[...String(id)].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % PALETTE.length]

  const doctor = id => people[id]
    ? { colour: colourFor(id), dept: '', ...people[id] }
    : { name: 'Former member', dept: '', colour: '#64748b' }

  const initials = name => name.replace('Dr. ', '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()

  const avatar = id =>
    h('span', { class: 'avatar', style: `background:${doctor(id).colour}`, 'aria-hidden': 'true' }, initials(doctor(id).name))

  const timeAgo = at => {
    const mins = Math.max(0, Math.round((Date.now() - at) / 60000))
    if (mins < 1) return 'now'
    if (mins < 60) return `${mins}m`
    return mins < 1440 ? `${Math.round(mins / 60)}h` : `${Math.round(mins / 1440)}d`
  }

  const hostOf = url => {
    try {
      return new URL(url).hostname.replace(/^www\./, '')
    } catch {
      return ''
    }
  }

  // Turns https:// addresses in a message into safe links. Everything else stays plain text.
  function linkify(text) {
    return String(text).split(/(https:\/\/[^\s<>"]+)/g).map((part, i) =>
      i % 2 === 1 && hostOf(part)
        ? h('a', { href: part, target: '_blank', rel: 'noopener noreferrer' }, part)
        : part)
  }

  // A one-line input with a button; calls onSend with the typed text.
  function replyForm(id, label, button, onSend) {
    const input = h('input', { id, placeholder: label, 'aria-label': label, autocomplete: 'off', maxlength: 1000 })
    const submit = event => {
      event.preventDefault()
      onSend(input.value)
    }
    return h('form', { class: 'reply', onsubmit: submit }, input, h('button', { type: 'submit', class: 'primary' }, button))
  }

  window.UI = { h, people, doctor, avatar, timeAgo, hostOf, linkify, replyForm }
})()
