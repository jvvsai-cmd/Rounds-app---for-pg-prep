// Guidance for residents (thesis, exams, training, careers) and the previous-year-papers index.
// All text is our own wording. Papers are never copied: each entry links to the university or the host.
// The thesis facts marked "NBEMS" come from the NBEMS DNB Orthopaedics curriculum. MS universities set their own dates.
;(function () {
  const google = q => `https://www.google.com/search?q=${encodeURIComponent(q)}`

  const guide = [
    {
      id: 'thesis', title: 'Thesis, step by step',
      lead: 'A thesis is compulsory for MS and DNB. Start in the first months, because a late thesis can stop you from sitting the exam.',
      steps: [
        ['Choose a question you can finish', 'Pick something your unit sees often, so patients are available. Ask your guide early. A small clean study beats an ambitious one you cannot complete.'],
        ['Write the question as PICO', 'Population, Intervention, Comparison, Outcome. If you cannot state these in one line each, the title is not ready.'],
        ['Read what exists', 'Search PubMed for the last 5 to 10 years. Note what is unknown. This becomes the review of literature.'],
        ['Write the protocol', 'NBEMS wants: title (120 characters), structured synopsis, introduction, review of literature, aim and objectives, methods, 10 to 25 references in ICMJE style.'],
        ['Get ethics approval before any data', 'Institutional ethics committee approval is required before you start. Ask your committee whether data collected earlier can be used. Usually it cannot.'],
        ['Fix your methods on paper', 'Setting, duration, design, inclusion and exclusion, sample size, intervention, data collection, primary and secondary outcomes, statistics, consent.'],
        ['Collect data in a sheet from day one', 'Use one spreadsheet with a coded row per patient, and a printed proforma. Back it up. Never store names, phone numbers or photos that identify a patient.'],
        ['Analyse and write as you go', 'Write the introduction and methods while data comes in. Plan the statistics before the data, not after.'],
        ['Submit with time to spare', 'Allow weeks for guide corrections, plagiarism check and binding.']
      ],
      facts: [
        'NBEMS: protocol within 90 days of joining. Ethics committee approval letter must be attached.',
        'NBEMS: thesis is a maximum of 80 pages including references and annexures, with the standard sections (introduction, review, aim, methods, results, discussion, summary, references).',
        'NBEMS: final submission cut-off is 30 June for the December exam, and 31 December for the June exam. No thesis means no exam.',
        'MS under a state health university: dates and format are set by that university. Ask your department for the current circular.'
      ]
    },
    {
      id: 'year-plan', title: 'What to do in each year',
      lead: 'A plan drawn from the NBEMS training schedule. Your department may differ.',
      steps: [
        ['First six months', 'Learn history taking and examination, splints, traction and plaster slabs, record keeping and consent, and closed reduction under supervision. Attend a research methodology course and start the thesis.'],
        ['Year 1', 'Basic sciences, fracture principles, approaches and common fractures. Scrub, assist, and do OPD and casualty work. Fix the thesis protocol.'],
        ['Year 2', 'Joint, spine, hand, foot and ankle, sports and paediatric conditions. Do more procedures under supervision. Present at a journal club and a seminar. Collect thesis data.'],
        ['Year 3', 'Tumours, infection, rehabilitation and revision of everything. Finish the thesis. Practise spotters, X-ray reading and viva. Do mock exams.'],
        ['Throughout', 'Keep the logbook up to date. Attend and present at conferences. Write a case report. Choose an area of interest for a fellowship.']
      ]
    },
    {
      id: 'exam-tips', title: 'Exam tips',
      lead: 'The NBEMS theory papers are short notes of 10 marks each. State universities usually set four papers: applied basic sciences, trauma, orthopaedic diseases, and recent advances.',
      steps: [
        ['Write short notes in a fixed shape', 'Definition or classification, clinical features, investigations, treatment by type or stage, complications, one line on recent advances. Draw a small labelled sketch if it helps.'],
        ['Learn classifications as a list, then use them', 'Name, author, and what each type means for treatment. Examiners usually ask what you will do with the grade.'],
        ['Practise from papers', 'Use the Papers tab. Do a full paper in the time given, then list the topics that came up and revise those.'],
        ['Prepare spotters weekly', 'Instruments, implants, specimens, X-rays and clinical photographs. Look at ten a day from the notes and the Library.'],
        ['Case presentation', 'Present in the same order every time: complaint, history, examination, diagnosis, investigations, plan. Say what you would do next, not only what you found.'],
        ['Viva', 'If you do not know, say what you would look up or ask for. Do not guess a dose, a gap or an angle.'],
        ['Use short sessions', 'Ten minutes of questions a day, with the spaced review in this app, holds more than one long weekend.']
      ]
    },
    {
      id: 'skills', title: 'Skills, logbook and papers',
      lead: 'These are marked as part of the training schedule and will also help you later.',
      steps: [
        ['Logbook', 'Write each case the same day. Get it signed regularly rather than all at the end.'],
        ['Seminar and journal club', 'One clear message, few slides, a critical look at the methods. Practise it aloud with a timer.'],
        ['Case report', 'A rare or instructive case with consent. Ask your guide for a target journal before you write.'],
        ['Conferences', 'Submit an abstract each year. Look at the state and national association calendar in the Library.'],
        ['Documentation', 'Consent, notes and medicolegal records protect you. See the ethics and medicolegal topic.']
      ]
    },
    {
      id: 'careers', title: 'After residency',
      lead: 'Choose a direction by the end of year 2. See the Library for abroad options, pathways and events.',
      steps: [
        ['Senior residency', 'Most people work as a senior resident for one to three years. Use it to do more operating.'],
        ['Fellowships', 'Common areas: joint replacement, arthroscopy and sports, spine, hand and microsurgery, trauma, paediatric orthopaedics and oncology. Look for a fellowship that gives hands-on cases.'],
        ['Practice', 'Government, teaching, corporate or your own set-up. Learn billing, consent and medicolegal basics early.'],
        ['Abroad', 'Each country has its own exams and rules, and they change. Read the official site before making plans.']
      ]
    }
  ]

  // Rough map of the usual four MS papers to our subjects. Universities differ, so it is only a guide.
  const paperMap = [
    { id: 'p1', title: 'Paper I: applied basic sciences', subjects: ['basic-science', 'surgical-approaches', 'research-ethics'] },
    { id: 'p2', title: 'Paper II: trauma', subjects: ['trauma-principles', 'upper-limb-trauma', 'lower-limb-trauma'] },
    { id: 'p3', title: 'Paper III: orthopaedic diseases', subjects: ['paediatric', 'infection', 'tumour', 'spine', 'hand-nerve', 'foot-ankle', 'adult-joints', 'shoulder-elbow-sports', 'clinical-exam', 'practical'],
      // topics from other subjects that past Paper III papers have asked
      topics: ['amputations', 'articular-cartilage', 'bone-grafts', 'compartment-syndrome', 'fat-embolism-crush', 'gait', 'ilizarov-deformity', 'implants-devices', 'kienbock-wrist', 'malunion-upper-limb', 'metabolic-bone', 'minimal-access', 'nerve-injury', 'nonunion-malunion', 'orthopaedic-imaging', 'orthoses-prosthetics', 'pathological-fractures', 'perilunate', 'rehab-principles'] },
    { id: 'p4', title: 'Paper IV: recent advances', subjects: ['arthroplasty', 'rehab', 'residency'] }
  ]

  // Official sites are linked where we could open them. Where we could not, only a search link is given.
  const universities = [
    { id: 'ntruhs', short: 'NTRUHS', name: 'Dr NTR University of Health Sciences', state: 'Andhra Pradesh', site: '', search: google('NTRUHS MS Orthopaedics previous question papers') },
    { id: 'knruhs', short: 'KNRUHS', name: 'Kaloji Narayana Rao University of Health Sciences', state: 'Telangana', site: 'https://www.knruhs.telangana.gov.in/', search: google('KNRUHS MS Orthopaedics previous question papers') },
    { id: 'muhs', short: 'MUHS', name: 'Maharashtra University of Health Sciences', state: 'Maharashtra', site: 'https://www.muhs.ac.in/', search: google('MUHS MS Orthopaedics previous question papers') },
    { id: 'tnmgrmu', short: 'TNMGRMU', name: 'The Tamil Nadu Dr. M.G.R. Medical University', state: 'Tamil Nadu', site: 'https://www.tnmgrmu.ac.in/', search: google('TNMGRMU MS Orthopaedics previous question papers') },
    { id: 'dnb', short: 'DNB', name: 'NBEMS: DNB Orthopaedics (national board)', state: 'All India', site: 'https://natboard.edu.in/', search: google('NBEMS DNB Orthopaedics previous question papers') },
    { id: 'kuhs', short: 'KUHS', name: 'Kerala University of Health Sciences', state: 'Kerala', site: 'https://kuhs.ac.in/', search: google('KUHS MS Orthopaedics previous question papers') },
    { id: 'delhi', short: 'Delhi', name: 'University of Delhi and GGSIPU (Delhi colleges)', state: 'Delhi', site: 'https://www.du.ac.in/', search: google('Delhi University MS Orthopaedics previous question papers') },
    { id: 'mpmsu', short: 'MPMSU', name: 'Madhya Pradesh Medical Science University', state: 'Madhya Pradesh', site: '', search: google('MPMSU MS Orthopaedics previous question papers') }
  ]

  // Public collections of MS Orthopaedics papers from other universities. They follow the same four-paper pattern.
  const openPapers = [
    { id: 'kmc', title: 'Manipal (KMC) MS Orthopaedics papers, 2012 to 2018', url: 'https://libportal.manipal.edu/KMC/trail/postgraduatecourses/kmc/ms/ms-orthopedics/2018/Apr-2018.pdf', note: 'One example, April 2018. The same folder has other sessions.' },
    { id: 'sduaher', title: 'SDUAHER MS Orthopaedics papers, 2019 to 2025', url: 'https://dspace.sduaher.ac.in/jspui/bitstream/123456789/7689/1/MS%20ORTHOPEDICS%20JULY%202021.pdf', note: 'One example, July 2021, from the university repository.' },
    { id: 'bfuhs', title: 'BFUHS MS Orthopaedics syllabus and model papers', url: 'https://www.bfuhs.ac.in/examination/Syllabus/Orthopaedics.pdf', note: 'Syllabus with suggested books and model test papers.' },
    { id: 'nbems', title: 'NBEMS official site: DNB curriculum and exam notices', url: 'https://nbe.edu.in/', note: 'Curriculum, thesis rules and notices for DNB Orthopaedics.' }
  ]

  const api = { guide, paperMap, universities, openPapers }
  if (typeof module !== 'undefined' && module.exports) module.exports = api
  else window.Guide = api
})()
