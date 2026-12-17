// Turns the General Medicine, Psychiatry and orthopaedic Paper III rows into the same notes and questions
// the rest of the app uses.
;(function () {
  const inNode = typeof module !== 'undefined'
  const specialities = [
    { prefix: 'med', area: 'General Medicine',
      parts: inNode ? [require('./med-notes-1.js'), require('./med-notes-2.js'), require('./med-notes-3.js'), require('./med-notes-4.js')]
        : [window.MedNotes1, window.MedNotes2, window.MedNotes3, window.MedNotes4],
      index: inNode ? require('./syllabus-medicine.js') : window.SyllabusMedicine },
    { prefix: 'psy', area: 'Psychiatry',
      parts: inNode ? [require('./psy-notes-1.js'), require('./psy-notes-2.js'), require('./psy-notes-3.js')]
        : [window.PsyNotes1, window.PsyNotes2, window.PsyNotes3],
      index: inNode ? require('./syllabus-psychiatry.js') : window.SyllabusPsychiatry }
  ]
  const ortho = inNode ? require('./syllabus.js') : window.Syllabus
  // Where each orthopaedic subject's notes are filed, and which chat room discusses them.
  const rooms = {
    'adult-joints': ['Arthroplasty', 'arthroplasty'], paediatric: ['Paediatrics', 'paediatrics'], infection: ['Infection', 'general'],
    tumour: ['Tumour', 'tumour'], spine: ['Spine', 'spine'], 'hand-nerve': ['Hand', 'hand'], 'foot-ankle': ['Foot and ankle', 'trauma'],
    'shoulder-elbow-sports': ['Sports and shoulder', 'general'], 'basic-science': ['Basic science', 'basic-science'],
    'trauma-principles': ['Trauma', 'trauma'], 'upper-limb-trauma': ['Hand', 'hand'], rehab: ['Rehabilitation', 'general'],
    'clinical-exam': ['Exam practice', 'exam-prep']
  }
  const cold = inNode ? [require('./cold-notes-1.js'), require('./cold-notes-2.js'), require('./cold-notes-3.js')]
    : [window.ColdNotes1, window.ColdNotes2, window.ColdNotes3]

  const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  // Rows list the right answer first. Its shown position comes from the question id, so it never moves
  // when other questions are added, and saved answers keep their meaning.
  const place = id => [...id].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) % 100003, 7) % 4

  const topics = []
  const questions = []
  const sets = specialities.map(({ prefix, area, parts, index }) => {
    const titles = new Map(index.flatMap(subject => subject[4]).map(row => row.split(' | ')[0]).map(name => [`${prefix}-${slug(name)}`, name]))
    return { parts, about: id => ({ area, channel: 'general', title: titles.get(id) || id }) }
  })
  sets.push({ parts: cold, about: id => {
    const topic = ortho.topics.find(t => t.id === id)
    const [area, channel] = rooms[topic.subject]
    return { area, channel, title: topic.title }
  } })

  for (const { parts, about } of sets) {
    for (const [id, points, highYield, viva, ...items] of parts.flat()) {
      const { area, channel, title } = about(id)
      topics.push({ id, area, channel, title, searchTerm: title.toLowerCase(), points, highYield, viva })
      items.forEach(([text, right, a, b, c, why], n) => {
        const qid = `g-${id}-${n + 1}`
        const answer = place(qid)
        const options = [a, b, c]
        options.splice(answer, 0, right)
        questions.push({ id: qid, topic: id, text, options, answer, why })
      })
    }
  }

  const api = { topics, questions }
  if (inNode) module.exports = api
  else window.SpecContent = api
})()
