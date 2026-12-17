// Curated starter library. Every link points to the source itself; nothing is copied.
// Links were checked on 2026-12-15. Books have no link on purpose.
;(function () {
  const ALL = ['MBBS', 'Intern', 'PG', 'Consultant', 'AYUSH']
  const SENIOR = ['PG', 'Consultant']
  const ORTHO = 'Orthopaedics'
  const GENERAL = 'All specialities'
  const MEDICINE = 'General Medicine'
  const PSYCHIATRY = 'Psychiatry'
  const SURGERY = 'General Surgery'
  const ENT = 'ENT'
  const OPHTHALMOLOGY = 'Ophthalmology'
  const NMC_CURRICULA = 'https://nmc.org.in/page/information-desk-for-colleges-pg-curriculum'

  const kindLabels = {
    video: 'Videos', book: 'Books', reference: 'References', journal: 'Journals', exam: 'Exams',
    career: 'Careers', abroad: 'Abroad', guidance: 'Guidance', telegram: 'Telegram', event: 'Events', other: 'Other'
  }

  const r = (id, kind, title, url, note, audience = ALL, area = ORTHO) => ({ id: `c-${id}`, kind, title, url, note, audience, area })

  const resources = [
    r('ao-surgery-reference', 'reference', 'AO Surgery Reference', 'https://surgeryreference.aofoundation.org/', 'Fracture classification, approaches and fixation steps, organised by bone and region.', SENIOR),
    r('orthobullets', 'reference', 'Orthobullets', 'https://www.orthobullets.com/', 'Topic summaries and question banks. Some features may need an account.', ALL),
    r('wheeless', 'reference', "Wheeless' Textbook of Orthopaedics", 'https://www.wheelessonline.com/', 'Online orthopaedic reference with short topic entries.', ['MBBS', 'Intern', 'PG', 'Consultant']),
    r('orthoinfo', 'reference', 'OrthoInfo (AAOS)', 'https://orthoinfo.aaos.org/', 'Plain-language explanations of conditions. Useful for counselling patients.', ['MBBS', 'Intern', 'PG', 'AYUSH']),
    r('radiopaedia', 'reference', 'Radiopaedia', 'https://radiopaedia.org/', 'Radiology cases and articles for learning to read films.', ALL),
    r('bookshelf', 'reference', 'NCBI Bookshelf and StatPearls', 'https://www.ncbi.nlm.nih.gov/books/', 'Free medical textbooks and concise topic reviews.', ALL, GENERAL),
    r('pubmed', 'reference', 'PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Search the research literature, including reviews and case series.', SENIOR, GENERAL),
    r('yt-orthobullets', 'video', 'Orthobullets on YouTube', 'https://www.youtube.com/@orthobullets', "Orthobullets' official YouTube channel.", ['MBBS', 'Intern', 'PG', 'Consultant']),
    r('yt-ao', 'video', 'AO Foundation on YouTube', 'https://www.youtube.com/@AOFoundation', 'Official channel of the AO Foundation, which teaches fracture fixation.', SENIOR),
    r('jbjs', 'journal', 'The Journal of Bone and Joint Surgery', 'https://jbjs.org/', 'Major orthopaedic journal. Many articles need a subscription.', SENIOR),
    r('bjj', 'journal', 'The Bone and Joint Journal', 'https://www.boneandjoint.org.uk/', 'Orthopaedic journals and education from Bone and Joint.', SENIOR),
    r('book-apley', 'book', "Apley and Solomon's System of Orthopaedics and Trauma", '', 'Classic textbook for MBBS and postgraduate revision.', ['MBBS', 'PG']),
    r('book-maheshwari', 'book', 'Essential Orthopaedics (Maheshwari)', '', 'Concise Indian text widely used for MBBS and PG exams.', ['MBBS', 'Intern', 'PG']),
    r('book-miller', 'book', "Miller's Review of Orthopaedics", '', 'Exam-focused revision book used for PG preparation.', SENIOR),
    r('book-campbell', 'book', "Campbell's Operative Orthopaedics", '', 'Detailed operative reference for postgraduates and fellows.', SENIOR),
    r('book-rockwood', 'book', "Rockwood and Green's Fractures in Adults", '', 'Comprehensive fracture reference.', SENIOR),
    r('nbems', 'exam', 'NBEMS (NEET-PG and DNB)', 'https://natboard.edu.in/', 'Official notices for NEET-PG, DNB and related exams.', ['MBBS', 'Intern', 'PG'], GENERAL),
    r('nmc', 'guidance', 'National Medical Commission', 'https://www.nmc.org.in/', 'Regulations, registration and guidance for medical education in India.', ALL, GENERAL),
    r('doctutorials', 'exam', 'DocTutorials', 'https://www.doctutorials.com/', 'Paid exam-preparation platform for NEET-PG, FMGE and residency. Compare options before subscribing.', ['MBBS', 'Intern', 'PG'], GENERAL),
    r('rcseng', 'exam', 'Royal College of Surgeons of England', 'https://www.rcseng.ac.uk/', 'Information on the MRCS exam and surgical training in the UK.', ['Intern', 'PG', 'Consultant']),
    r('jcie', 'exam', 'Joint Committee on Intercollegiate Examinations', 'https://www.jcie.org.uk/', 'Information on UK intercollegiate surgical exams, including FRCS (Tr and Orth).', SENIOR),
    r('usmle', 'exam', 'USMLE', 'https://www.usmle.org/', 'Official site for the US medical licensing exams.', ['MBBS', 'Intern', 'PG'], GENERAL),
    r('ecfmg', 'abroad', 'ECFMG', 'https://www.ecfmg.org/', 'Certification that international graduates need before US residency.', ['MBBS', 'Intern', 'PG'], GENERAL),
    r('nrmp', 'abroad', 'NRMP (The Match)', 'https://www.nrmp.org/', 'How the US residency match works, with outcome data by specialty.', ['MBBS', 'Intern', 'PG'], GENERAL),
    r('gmc', 'abroad', 'General Medical Council (UK)', 'https://www.gmc-uk.org/', 'Registration for international graduates, including PLAB information.', ['MBBS', 'Intern', 'PG', 'Consultant'], GENERAL),
    r('amc', 'abroad', 'Australian Medical Council', 'https://www.amc.org.au/', 'Assessment pathways for international medical graduates in Australia.', ['MBBS', 'Intern', 'PG', 'Consultant'], GENERAL),
    r('aoa', 'abroad', 'Australian Orthopaedic Association', 'https://www.aoa.org.au/', 'Orthopaedic training and specialist pathways in Australia.', SENIOR),
    r('boa', 'guidance', 'British Orthopaedic Association', 'https://www.boa.ac.uk/', 'UK trauma and orthopaedics guidance, education and training information.', SENIOR),
    r('aaos', 'guidance', 'AAOS', 'https://www.aaos.org/', 'US orthopaedic society: guidelines, education and its annual meeting.', SENIOR),
    r('ao-foundation', 'guidance', 'AO Foundation', 'https://www.aofoundation.org/', 'Courses and education in fracture care from the AO Foundation.', SENIOR),
    r('med-nmc', 'exam', 'NMC curriculum: MD General Medicine', NMC_CURRICULA, 'Official competencies, syllabus and theory papers. Open the General Medicine file on this page.', SENIOR, MEDICINE),
    r('med-msd', 'reference', 'MSD Manual, professional version', 'https://www.msdmanuals.com/professional', 'Free clinical reference written for health professionals.', ALL, MEDICINE),
    r('med-who', 'guidance', 'WHO guidelines', 'https://www.who.int/publications/who-guidelines', 'World Health Organization guidelines, free to read.', SENIOR, MEDICINE),
    r('med-icmr', 'guidance', 'ICMR', 'https://www.icmr.gov.in/', 'Indian Council of Medical Research: national guidance and research.', SENIOR, MEDICINE),
    r('med-ncdc', 'guidance', 'National Centre for Disease Control', 'https://ncdc.mohfw.gov.in/', 'Indian programmes and guidance on communicable disease and outbreaks.', SENIOR, MEDICINE),
    r('med-japi', 'journal', 'Journal of the Association of Physicians of India', 'https://japi.org/', 'Indian internal medicine journal.', SENIOR, MEDICINE),
    r('med-book-api', 'book', 'API Textbook of Medicine', '', 'On the NMC recommended reading list.', SENIOR, MEDICINE),
    r('med-book-harrison', 'book', "Harrison's Principles of Internal Medicine", '', 'On the NMC recommended reading list.', SENIOR, MEDICINE),
    r('med-book-davidson', 'book', "Davidson's Principles and Practice of Medicine", '', 'On the NMC recommended reading list.', ['MBBS', 'PG'], MEDICINE),
    r('psy-nmc', 'exam', 'NMC curriculum: MD Psychiatry', NMC_CURRICULA, 'Official competencies, syllabus and theory papers. Open the Psychiatry file on this page.', SENIOR, PSYCHIATRY),
    r('psy-icd11', 'reference', 'ICD-11 browser (WHO)', 'https://icd.who.int/browse/2024-01/mms/en', 'Current international classification, including mental and behavioural disorders.', SENIOR, PSYCHIATRY),
    r('psy-who', 'guidance', 'WHO mental health and substance use', 'https://www.who.int/teams/mental-health-and-substance-use', 'World Health Organization programmes and publications.', SENIOR, PSYCHIATRY),
    r('psy-msd', 'reference', 'MSD Manual, professional version', 'https://www.msdmanuals.com/professional', 'Free clinical reference, including psychiatry and substance use.', ALL, PSYCHIATRY),
    r('psy-book-kaplan', 'book', "Kaplan and Sadock's Synopsis of Psychiatry", '', 'On the NMC recommended reading list.', SENIOR, PSYCHIATRY),
    r('psy-book-stahl', 'book', "Stahl's Essential Psychopharmacology", '', 'On the NMC recommended reading list.', SENIOR, PSYCHIATRY),
    r('psy-book-fish', 'book', "Fish's Clinical Psychopathology", '', 'On the NMC recommended reading list.', SENIOR, PSYCHIATRY),
    r('sur-nmc', 'exam', "NMC curriculum: MS General Surgery", NMC_CURRICULA, "Official competencies, syllabus and theory papers. Open the MS in General Surgery file on this page.", SENIOR, SURGERY),
    r('sur-tms', 'reference', "Teach Me Surgery", 'https://teachmesurgery.com/', "Free short topic reviews with diagrams.", SENIOR, SURGERY),
    r('sur-acs', 'reference', "American College of Surgeons", 'https://www.facs.org/', "Trauma and surgical education resources.", SENIOR, SURGERY),
    r('sur-book-bailey', 'book', "Bailey and Love's Short Practice of Surgery", '', "On the NMC recommended reading list.", SENIOR, SURGERY),
    r('sur-book-schwartz', 'book', "Schwartz's Principles of Surgery", '', "On the NMC recommended reading list.", SENIOR, SURGERY),
    r('sur-book-das', 'book', "A Manual on Clinical Surgery, S. Das", '', "On the NMC recommended reading list.", SENIOR, SURGERY),
    r('ent-nmc', 'exam', "NMC curriculum: MS ENT", NMC_CURRICULA, "Official competencies, syllabus and theory papers. Open the MS in ENT file on this page.", SENIOR, ENT),
    r('ent-msd', 'reference', "MSD Manual: ear, nose and throat", 'https://www.msdmanuals.com/professional/ear,-nose,-and-throat-disorders', "Free clinical reference.", SENIOR, ENT),
    r('ent-book-scott', 'book', "Scott-Brown's Otorhinolaryngology and Head and Neck Surgery", '', "On the NMC recommended reading list.", SENIOR, ENT),
    r('ent-book-cummings', 'book', "Cummings Otolaryngology, Head and Neck Surgery", '', "On the NMC recommended reading list.", SENIOR, ENT),
    r('ent-book-glasscock', 'book', "Glasscock-Shambaugh's Surgery of the Ear", '', "On the NMC recommended reading list.", SENIOR, ENT),
    r('ent-book-shah', 'book', "Color Atlas of Head and Neck Surgery, Jatin P. Shah", '', "On the NMC recommended reading list.", SENIOR, ENT),
    r('oph-nmc', 'exam', "NMC curriculum: MS Ophthalmology", NMC_CURRICULA, "Official competencies, syllabus and theory papers. Open the MS in Ophthalmology file on this page.", SENIOR, OPHTHALMOLOGY),
    r('oph-eyewiki', 'reference', "EyeWiki (American Academy of Ophthalmology)", 'https://eyewiki.aao.org/Main_Page', "Free eye encyclopaedia written by ophthalmologists.", SENIOR, OPHTHALMOLOGY),
    r('oph-eyerounds', 'reference', "EyeRounds, University of Iowa", 'https://eyerounds.org/', "Free cases, atlas and tutorials.", SENIOR, OPHTHALMOLOGY),
    r('oph-msd', 'reference', "MSD Manual: eye disorders", 'https://www.msdmanuals.com/professional/eye-disorders', "Free clinical reference.", SENIOR, OPHTHALMOLOGY),
    r('oph-book-yanoff', 'book', "Ophthalmology, Yanoff and Duker", '', "On the NMC recommended reading list.", SENIOR, OPHTHALMOLOGY),
    r('oph-book-shields', 'book', "Shields' Textbook of Glaucoma", '', "On the NMC recommended reading list.", SENIOR, OPHTHALMOLOGY)
  ]

  const pathways = [
    {
      id: 'india', title: 'Orthopaedics in India',
      steps: [
        'Complete MBBS and internship, then register with the state or National Medical Commission.',
        'Take NEET-PG. Your rank decides which college and which MS or DNB Orthopaedics seat you can get.',
        'Complete the 3-year MS or DNB. Keep a logbook, attend AO and other skills courses, and present or publish when you can.',
        'Optionally add a fellowship in arthroplasty, arthroscopy and sports, spine, trauma, paediatric orthopaedics, hand or oncology.',
        'Practise in a hospital or teaching post, or build a private practice.'
      ],
      links: ['c-nbems', 'c-nmc', 'c-aaos']
    },
    {
      id: 'uk', title: 'Orthopaedics in the UK',
      steps: [
        'Show English-language ability and pass PLAB (or use an accepted alternative route).',
        'Register with the GMC and find a UK hospital job.',
        'Pass MRCS and build a portfolio: audits, research, courses and logbook.',
        'Apply for national selection to Trauma and Orthopaedics specialty training. It is very competitive.',
        'Complete training and the FRCS (Tr and Orth) exam.'
      ],
      links: ['c-gmc', 'c-rcseng', 'c-boa', 'c-jcie']
    },
    {
      id: 'us', title: 'Orthopaedics in the USA',
      steps: [
        'Pass USMLE Step 1 (pass or fail) and Step 2 CK.',
        'Get ECFMG certification as an international graduate.',
        'Build US clinical experience and orthopaedic research, and secure strong letters.',
        'Apply through ERAS and the NRMP Match. Orthopaedic surgery is among the most competitive specialties.',
        'Complete a 5-year residency, then optional fellowship.'
      ],
      links: ['c-usmle', 'c-ecfmg', 'c-nrmp', 'c-aaos']
    },
    {
      id: 'australia', title: 'Orthopaedics in Australia',
      steps: [
        'Pass the Australian Medical Council exams, or use another accepted pathway.',
        'Register with the Medical Board and work as a hospital doctor.',
        'Apply to the Australian Orthopaedic Association training programme.',
        'Specialists trained overseas can apply for assessment through the specialist pathway.'
      ],
      links: ['c-amc', 'c-aoa']
    }
  ]

  const pathwayNote = 'Rules, fees and competition change often. Confirm everything on the official links before making decisions.'

  const api = { resources, kindLabels, pathways, pathwayNote }
  if (typeof module !== 'undefined') module.exports = api
  else window.Library = api
})()
