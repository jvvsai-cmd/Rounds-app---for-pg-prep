// Ask: questions about orthopaedics, exams and this app. Without a server key this is free: the question is
// copied with study instructions and pasted into the person's own ChatGPT or Gemini. With a key, it is a chat here.
;(function () {
  const { h } = window.UI
  const MAX_QUESTION = 800
  const STARTERS = [
    'Explain the Ponseti method for clubfoot',
    'Quiz me on supracondylar fractures of the humerus',
    'Make a 4-week revision plan for trauma',
    'Give me thesis topic ideas for a first-year resident',
    'What is the latest on tranexamic acid in arthroplasty?'
  ]

  const SERVICES = [['ChatGPT', 'https://chatgpt.com/'], ['Gemini', 'https://gemini.google.com/app']]
  const instructions = person => `I am ${/^[aeiou]/.test(person) ? 'an' : 'a'} ${person} in India. Answer as a study guide for a medical reader.
- Lead with the answer, then what decides an exam answer or a clinical decision: classification, indications, steps, complications, numbers.
- Use short bullets, under about 350 words unless I ask for more.
- Search the web for recent or checkable facts and give the links (PubMed, journals, societies, NBEMS, university sites).
- Say when you are unsure or practice varies. Never invent references, numbers or exam questions, and never say a question appeared in a particular paper or year.
- If I ask to be quizzed, ask one question at a time and wait for my answer.
- This is for learning and reference, not for deciding the care of a particular patient.

My question: `

  // Answers use "- " bullets and **bold** only, and are drawn as text, never as HTML.
  const inline = line => line.split(/(\*\*[^*]+\*\*)/).map(part => (/^\*\*[^*]+\*\*$/.test(part) ? h('strong', null, part.slice(2, -2)) : part))

  function body(text) {
    const out = []
    let list = null
    for (const raw of text.split('\n')) {
      const line = raw.trim()
      const item = /^[-•]\s+(.*)/.exec(line)
      if (item) {
        if (!list) { list = h('ul'); out.push(list) }
        list.append(h('li', null, ...inline(item[1])))
      } else {
        list = null
        if (line) out.push(h('p', null, ...inline(line)))
      }
    }
    return out
  }

  function answer(app, turn) {
    const web = turn.sources.filter(s => s.url.startsWith('https://'))
    return h('div', { class: 'bubble' }, body(turn.text),
      turn.topics.length > 0 && h('div', { class: 'chips wrap' }, turn.topics.map(t => h('button', { class: 'chip', onclick: () => app.openTopic(t.id) }, `Open: ${t.title}`))),
      web.length > 0 && h('small', { class: 'muted' }, 'From the web: ', web.map((s, i) => [i ? ' · ' : '', h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.title)])),
      turn.searched && web.length === 0 && h('small', { class: 'muted' }, 'Searched the web.'))
  }

  function composer(app) {
    const input = h('textarea', {
      id: 'ask-input', rows: 2, maxlength: MAX_QUESTION, 'aria-label': 'Your question', placeholder: 'Ask about a topic, an exam, a thesis, or this app. No patient details.',
      onkeydown: e => {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); app.askGuide(input.value) }
      }
    }, app.askDraft || '')
    return h('div', { class: 'ask-compose' }, input,
      h('button', { class: 'primary', disabled: app.askBusy, onclick: () => app.askGuide(input.value) }, app.askBusy ? 'Thinking…' : 'Ask'))
  }

  function problemWith(question) {
    if (!question) return 'Type a question first.'
    const found = window.Logic.findIdentifiers(question).filter(label => label !== 'full date')
    return found.length ? `Remove the ${found.join(', ')} first. This goes to an outside AI service and must never hold patient details.` : null
  }

  function free(app) {
    const input = h('textarea', {
      id: 'ask-input', rows: 3, maxlength: MAX_QUESTION, 'aria-label': 'Your question', placeholder: 'Ask about a topic, an exam or a thesis. No patient details.',
      oninput: () => { app.askDraft = input.value }
    }, app.askDraft || '')
    const spec = window.Specialties.get(app.specialty)
    const fallback = h('textarea', { rows: 6, readonly: true, hidden: true, 'aria-label': 'Prompt to copy' })
    // The links open the service themselves, so pop-up blockers leave them alone. The click only checks and copies.
    const copy = (name, event) => {
      const question = input.value.trim()
      const problem = problemWith(question)
      if (problem) { event.preventDefault(); app.notify(problem); return }
      const prompt = instructions(spec.person) + question
      const byHand = () => { fallback.value = prompt; fallback.hidden = false; app.notify('Could not copy. Copy the text in the box below.') }
      if (!navigator.clipboard) return byHand()
      navigator.clipboard.writeText(prompt).then(() => app.notify(`Copied. Paste it into ${name} and send.`), byHand)
    }
    return [
      h('h2', null, 'Ask the guide'),
      h('p', { class: 'muted' }, 'Free. Type a question, then pick a service: Rounds copies it with study instructions and opens your own account there. Paste and send.'),
      h('div', { class: 'chips wrap' }, (spec.starters || STARTERS).map(s => h('button', { class: 'chip', onclick: () => { input.value = app.askDraft = s } }, s))),
      h('div', { class: 'ask-compose' }, input),
      h('div', { class: 'ask-services' }, SERVICES.map(([name, url], i) =>
        h('a', { class: i ? 'button' : 'button primary', href: url, target: '_blank', rel: 'noopener noreferrer', onclick: e => copy(name, e) }, `Copy and open ${name}`))),
      fallback,
      h('small', { class: 'muted' }, 'Never type patient names, numbers or dates. The answer comes from that service, not from Rounds. It can be wrong, so check exam-critical facts in a textbook.')
    ]
  }

  function ask(app) {
    // The paid chat knows Orthopaedics only, so the other specialities use the free route.
    if (!app.guideOn || window.Specialties.get(app.specialty).id !== 'ortho') return free(app)
    const turns = app.askTurns
    return [
      h('div', { class: 'row' }, h('h2', null, 'Ask the guide'),
        turns.length > 0 && h('button', { onclick: () => app.clearAsk() }, 'New chat')),
      h('p', { class: 'muted' }, 'Orthopaedics, exam preparation, thesis and this app. It can search the web. For learning and reference, not for deciding care of a real patient. Check exam-critical facts in a textbook.'),
      turns.length === 0 && h('div', { class: 'chips wrap' }, STARTERS.map(s => h('button', { class: 'chip', onclick: () => app.askGuide(s) }, s))),
      h('div', { class: 'ask-log', 'aria-live': 'polite' },
        turns.map(t => (t.role === 'user' ? h('div', { class: 'bubble mine' }, h('p', null, t.text)) : answer(app, t))),
        app.askBusy && h('div', { class: 'bubble muted' }, h('p', null, 'Thinking, and searching the web if needed…'))),
      composer(app),
      h('small', { class: 'muted' }, 'Questions are sent to an AI service. Never type patient names, numbers or dates. Answers can be wrong.')
    ]
  }

  window.Views = { ...window.Views, ask }
})()
