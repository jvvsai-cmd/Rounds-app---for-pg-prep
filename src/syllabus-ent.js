// ENT syllabus index. Source: NMC guidelines for MS Otorhinolaryngology (course contents and theory papers).
// The grouping and suggested years are our own plan. A topic is "Title | point; point".
;(function () {
  const rows = [
    ['ent-basic', 'Basic sciences', 1, 'Anatomy and physiology of ear, nose, throat and neck.', [
      'Anatomy of the ear and temporal bone | Middle ear cleft; Inner ear; Surgical landmarks',
      'Anatomy of the nose and paranasal sinuses | Lateral wall; Blood supply; Skull base relations',
      'Anatomy of pharynx, larynx, trachea and oesophagus | Spaces; Nerve supply',
      'Neck spaces, cervical fascia and great vessels | Fascial planes; Lymph node levels',
      'Physiology of hearing and balance | Transmission; Vestibular reflexes',
      'Physiology of nose, voice, speech and swallowing | Airflow; Phonation; Deglutition',
      'Microbiology, immunology and haematology in ENT | Organisms; Allergy; Bleeding disorders',
      'Embryology and genetics in ENT | Arches and pouches; Syndromes'
    ]],
    ['ent-assess', 'Assessment and investigations', 1, 'Testing hearing, balance and imaging.', [
      'History and examination in ENT | Otoscopy; Endoscopy; Tuning forks',
      'Pure tone and impedance audiometry | Audiograms; Tympanometry; Special tests',
      'Otoacoustic emissions and evoked responses | OAE; ABR; ASSR',
      'Vestibular testing and nystagmus | Caloric test; Videonystagmography',
      'Imaging in ENT | Radiographic anatomy; CT; MRI',
      'Drugs used in ENT | Antibiotics; Antihistamines; Steroids; Local anaesthetics; Ototoxic drugs'
    ]],
    ['ent-ear', 'Otology and neurotology', 2, 'Ear, hearing, balance and facial nerve.', [
      'Diseases of the external ear | Otitis externa; Deformities and repair',
      'Acute otitis media and otitis media with effusion | Treatment; Grommets',
      'Mucosal chronic otitis media | Perforation; Tympanoplasty',
      'Squamous chronic otitis media and cholesteatoma | Mastoid surgery',
      'Complications of otitis media | Intracranial and extracranial; Sinus thrombosis; Otitic hydrocephalus',
      'Otosclerosis and other otic capsule disease | Stapedotomy',
      'Sudden and fluctuating sensorineural hearing loss | Work up; Steroids',
      'Presbycusis, noise and ototoxic hearing loss | Prevention; Monitoring',
      'Meniere disease | Diagnosis; Stepwise treatment',
      'Vertigo and vestibular disorders | BPPV; Neuritis; Central causes',
      'Tinnitus | Assessment; Management',
      'Facial nerve paralysis | Localisation; Grading; Decompression',
      'Temporal bone trauma and traumatic deafness | Fractures; Inner ear injury',
      'Tumours of the ear, temporal bone and cerebellopontine angle | Glomus; Acoustic neuroma',
      'The deaf child and hearing screening | Newborn screening; Habilitation',
      'Hearing aids and cochlear implants | Candidacy; Rehabilitation'
    ]],
    ['ent-nose', 'Rhinology', 2, 'Nose, sinuses and face.', [
      'External nose and nasal septum | Deviation; Septoplasty; Rhinoplasty',
      'Allergic and non-allergic rhinitis | Testing; Immunotherapy',
      'Acute and chronic rhinosinusitis | Criteria; Medical treatment',
      'Nasal polyposis | Types; Biologics; Recurrence',
      'Fungal sinusitis and mucormycosis | Allergic and invasive forms',
      'Complications of sinusitis | Orbital; Intracranial',
      'Epistaxis | Sources; Packing; Ligation',
      'Granulomatous and non-healing diseases of the nose | TB; Leprosy; Vasculitis; Rhinoscleroma',
      'Facial trauma, foreign bodies and rhinolith | Nasal and midface fractures',
      'Cerebrospinal fluid rhinorrhoea and skull base defects | Localisation; Repair',
      'Endoscopic sinus surgery | Steps; Complications; Pituitary approach',
      'Disorders of smell and facial pain | Assessment; Differential diagnosis',
      'Congenital diseases of the nose | Choanal atresia; Midline masses'
    ]],
    ['ent-throat', 'Laryngology and pharynx', 2, 'Mouth, pharynx, larynx and airway.', [
      'Diseases of the mouth and salivary glands | Ulcers; Sialadenitis; Stones',
      'Tonsils and adenoids | Infection; Surgery; Haemorrhage',
      'Deep neck space infections | Peritonsillar; Retropharyngeal; Parapharyngeal',
      'Dysphagia, pharyngeal pouch and oesophageal conditions | Evaluation; Endoscopy',
      'Congenital laryngeal disorders and stridor | Laryngomalacia; Webs',
      'Voice disorders and phonosurgery | Professional voice; Microlaryngeal surgery; Thyroplasty',
      'Neurological disorders of larynx and pharynx | Cord palsy',
      'Laryngeal infections and benign lesions | Croup; Epiglottitis; Papillomatosis',
      'Airway management and tracheostomy | Intubation; Laryngotomy; Stenosis',
      'Foreign bodies in the air and food passages | Bronchoscopy; Oesophagoscopy',
      'Snoring and obstructive sleep apnoea | Sleep study; Surgery',
      'Speech disorders and rehabilitation | Assessment; Therapy'
    ]],
    ['ent-headneck', 'Head and neck surgery', 3, 'Tumours, thyroid and reconstruction.', [
      'Neck swellings and congenital masses | Cysts; Sinuses',
      'Oral cavity cancer | Staging; Surgery',
      'Oropharyngeal and hypopharyngeal cancer | HPV; Organ preservation',
      'Nasopharyngeal carcinoma and angiofibroma | Presentation; Treatment',
      'Tumours of the nose and paranasal sinuses | Inverted papilloma; Maxillectomy',
      'Laryngeal cancer | Staging; Laryngectomy; Voice restoration',
      'Salivary gland tumours | Parotidectomy; Facial nerve',
      'Thyroid and parathyroid surgery | Goitre; Carcinoma; Nerve safety',
      'Neck dissection and metastatic neck | Levels; Types',
      'Reconstruction with grafts and flaps | Regional and distant flaps',
      'Radiotherapy, chemotherapy and cancer immunology | Indications; Toxicity',
      'Skull base and pituitary | Anatomy; Approaches'
    ]],
    ['ent-general', 'General principles and recent advances', 3, 'Surgical care and new technology.', [
      'Shock, fluids and transfusion in ENT surgery | Resuscitation; Replacement',
      'Anaesthesia for ENT | Shared airway; Hypotensive anaesthesia',
      'Head injury and intracranial haemorrhage | Recognition; Referral',
      'Aerospace and diving effects on ear and sinuses | Barotrauma',
      'Lasers, navigation and robotics | Safety; Indications',
      'Research, statistics and ethics | Thesis; Consent',
      'Recent advances in ENT and head and neck surgery | Where to follow evidence'
    ]],
    ['ent-practical', 'Clinical and practical examination', 3, 'Cases, spotters and viva.', [
      'Long and short cases in ENT | Ear; Nose; Throat; Neck',
      'Instruments | Identification; Uses',
      'Temporal bone dissection and operative viva | Steps; Landmarks',
      'Audiogram, tympanogram and radiology stations | Interpretation',
      'Specimens and drug spotters | Histopathology; Topical drugs'
    ]]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.SyllabusEnt = rows
})()
