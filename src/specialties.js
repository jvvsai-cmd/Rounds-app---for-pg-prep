// The specialities Rounds covers. Each adds its subjects and topics to the one syllabus, so videos, notes,
// questions and previous-year questions attach to any of them by topic id. Adding a speciality means one
// syllabus file and one entry here.
;(function () {
  const inNode = typeof module !== 'undefined'
  const syllabus = inNode ? require('./syllabus.js') : window.Syllabus

  const list = [
    {
      id: 'ortho', name: 'Orthopaedics', degree: 'MS Orthopaedics', person: 'orthopaedic postgraduate or surgeon',
      // Paper placing for Orthopaedics lives in guide.js.
      papers: null, rows: null, searchPlaceholder: 'Search topics, e.g. Ponseti', readSites: null, starters: null
    },
    {
      id: 'medicine', name: 'General Medicine', degree: 'MD General Medicine', person: 'general medicine postgraduate or physician',
      rows: inNode ? require('./syllabus-medicine.js') : window.SyllabusMedicine,
      idPrefix: 'med', searchPlaceholder: 'Search topics, e.g. heart failure',
      papers: [
        { id: 'p1', title: 'Paper I: basic sciences', subjects: ['med-basic'] },
        { id: 'p2', title: 'Paper II: therapeutics and tropical medicine', subjects: ['med-pharm', 'med-infect'] },
        { id: 'p3', title: 'Paper III: systemic medicine', subjects: ['med-cvs', 'med-resp', 'med-neph', 'med-gi', 'med-haem', 'med-endo', 'med-rheum', 'med-neuro', 'med-crit', 'med-other'] },
        { id: 'p4', title: 'Paper IV: recent advances', subjects: [] },
        { id: 'other', title: 'Practical and viva', subjects: ['med-practical'] }
      ],
      readSites: [['WHO guidelines', 'who.int'], ['MSD Manual, professional', 'msdmanuals.com/professional'], ['ICMR guidance', 'icmr.gov.in']],
      starters: ['Approach to hyponatraemia', 'Quiz me on acute coronary syndromes', 'Make a 4-week revision plan for nephrology', 'Give me thesis topic ideas for a first-year medicine resident']
    },
    {
      id: 'psychiatry', name: 'Psychiatry', degree: 'MD Psychiatry', person: 'psychiatry postgraduate or psychiatrist',
      rows: inNode ? require('./syllabus-psychiatry.js') : window.SyllabusPsychiatry,
      idPrefix: 'psy', searchPlaceholder: 'Search topics, e.g. lithium',
      papers: [
        { id: 'p1', title: 'Paper I: basic sciences', subjects: ['psy-basic', 'psy-psychology'] },
        { id: 'p2', title: 'Paper II: clinical psychiatry', subjects: ['psy-assess', 'psy-organic', 'psy-disorders', 'psy-treatment'] },
        { id: 'p3', title: 'Paper III: psychiatric specialties', subjects: ['psy-substance', 'psy-child', 'psy-special', 'psy-law'] },
        { id: 'p4', title: 'Paper IV: recent advances', subjects: [] },
        { id: 'other', title: 'Practical and viva', subjects: ['psy-practical'] }
      ],
      readSites: [['ICD-11 (WHO)', 'icd.who.int'], ['WHO mental health', 'who.int'], ['MSD Manual, professional', 'msdmanuals.com/professional']],
      starters: ['Explain the management of treatment resistant schizophrenia', 'Quiz me on descriptive psychopathology', 'Summarise the Mental Healthcare Act for the exam', 'Give me thesis topic ideas for a first-year psychiatry resident']
    },
    {
      id: 'surgery', name: 'General Surgery', degree: 'MS General Surgery', person: 'general surgery postgraduate or surgeon',
      rows: inNode ? require('./syllabus-surgery.js') : window.SyllabusSurgery,
      idPrefix: 'sur', searchPlaceholder: 'Search topics, e.g. hernia',
      papers: [
        { id: 'p1', title: 'Paper I: basic sciences', subjects: ['sur-basic'] },
        { id: 'p2', title: 'Paper II: principles and practice of surgery', subjects: ['sur-periop', 'sur-trauma', 'sur-headneck', 'sur-endobreast', 'sur-uppergi', 'sur-hpb', 'sur-lowergi', 'sur-hernia', 'sur-uro', 'sur-vascthor', 'sur-special'] },
        { id: 'p3', title: 'Paper III: operative surgery', subjects: ['sur-operative'] },
        { id: 'p4', title: 'Paper IV: recent advances', subjects: [] },
        { id: 'other', title: 'Practical and viva', subjects: ['sur-practical'] }
      ],
      readSites: [['NCBI Bookshelf (StatPearls)', 'ncbi.nlm.nih.gov/books'], ['Teach Me Surgery', 'teachmesurgery.com'], ['WHO guidelines', 'who.int']],
      starters: ['Approach to obstructive jaundice', 'Quiz me on inguinal hernia anatomy', 'Make a 4-week revision plan for breast and endocrine', 'Give me thesis topic ideas for a first-year surgery resident']
    },
    {
      id: 'ent', name: 'ENT', degree: 'MS ENT', person: 'ENT postgraduate or surgeon',
      rows: inNode ? require('./syllabus-ent.js') : window.SyllabusEnt,
      idPrefix: 'ent', searchPlaceholder: 'Search topics, e.g. cholesteatoma',
      papers: [
        { id: 'p1', title: 'Paper I: basic sciences', subjects: ['ent-basic', 'ent-assess'] },
        { id: 'p2', title: 'Paper II: principles and practice', subjects: ['ent-ear', 'ent-nose', 'ent-throat'] },
        { id: 'p3', title: 'Paper III: recent advances', subjects: [] },
        { id: 'p4', title: 'Paper IV: general surgical principles and head and neck', subjects: ['ent-headneck', 'ent-general'] },
        { id: 'other', title: 'Practical and viva', subjects: ['ent-practical'] }
      ],
      readSites: [['NCBI Bookshelf (StatPearls)', 'ncbi.nlm.nih.gov/books'], ['MSD Manual, professional', 'msdmanuals.com/professional'], ['WHO guidelines', 'who.int']],
      starters: ['Explain the types of tympanoplasty', 'Quiz me on neck space anatomy', 'Make a 4-week revision plan for otology', 'Give me thesis topic ideas for a first-year ENT resident']
    },
    {
      id: 'ophthalmology', name: 'Ophthalmology', degree: 'MS Ophthalmology', person: 'ophthalmology postgraduate or eye surgeon',
      rows: inNode ? require('./syllabus-ophthalmology.js') : window.SyllabusOphthalmology,
      idPrefix: 'oph', searchPlaceholder: 'Search topics, e.g. glaucoma',
      papers: [
        { id: 'p1', title: 'Paper I: basic sciences, refraction and optics', subjects: ['oph-basic', 'oph-optics', 'oph-invest'] },
        { id: 'p2', title: 'Paper II: clinical ophthalmology', subjects: ['oph-anterior', 'oph-glaucoma', 'oph-retina', 'oph-neuro'] },
        { id: 'p3', title: 'Paper III: systemic diseases', subjects: ['oph-systemic'] },
        { id: 'p4', title: 'Paper IV: recent advances and community', subjects: ['oph-community'] },
        { id: 'other', title: 'Practical and viva', subjects: ['oph-practical'] }
      ],
      readSites: [['EyeWiki (AAO)', 'eyewiki.aao.org'], ['EyeRounds', 'eyerounds.org'], ['NCBI Bookshelf (StatPearls)', 'ncbi.nlm.nih.gov/books']],
      starters: ['Explain angle closure disease', 'Quiz me on visual field defects', 'Make a 4-week revision plan for retina', 'Give me thesis topic ideas for a first-year ophthalmology resident']
    }
  ]

  const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  for (const item of [...syllabus.subjects, ...syllabus.topics]) item.specialty = item.specialty || 'ortho'
  for (const spec of list) {
    if (!spec.rows || syllabus.subjects.some(s => s.specialty === spec.id)) continue
    for (const [subject, title, year, about, topics] of spec.rows) {
      syllabus.subjects.push({ id: subject, title, about, specialty: spec.id })
      for (const row of topics) {
        const [name, points] = row.split(' | ')
        syllabus.topics.push({ id: `${spec.idPrefix}-${slug(name)}`, subject, specialty: spec.id, year, title: name, cover: points.split('; '), q: `${name} ${spec.name.toLowerCase()}` })
      }
    }
  }

  const get = id => list.find(s => s.id === id) || list[0]
  const subjectsOf = id => syllabus.subjects.filter(s => s.specialty === id)
  const topicsOf = id => syllabus.topics.filter(t => t.specialty === id)
  // Videos and questions carry a topic id. Anything not in the syllabus belongs to the first speciality.
  const byTopic = new Map(syllabus.topics.map(t => [t.id, t.specialty]))
  const specialtyOf = topicId => byTopic.get(topicId) || 'ortho'
  const papersOf = id => get(id).papers || window.Guide.paperMap

  const api = { list, get, subjectsOf, topicsOf, specialtyOf, papersOf, syllabus }
  if (inNode) module.exports = api
  else window.Specialties = api
})()
