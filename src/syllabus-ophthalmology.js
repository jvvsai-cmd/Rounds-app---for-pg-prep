// Ophthalmology syllabus index. Source: NMC guidelines for MS Ophthalmology (course contents and theory papers).
// The grouping and suggested years are our own plan. A topic is "Title | point; point".
;(function () {
  const rows = [
    ['oph-basic', 'Ocular basic sciences', 1, 'Anatomy, physiology and pathology of the eye.', [
      'Orbital and ocular anatomy | Gross anatomy; Histology',
      'Ocular embryology and development | Stages; Developmental anomalies',
      'Physiology of vision and ocular physiology | Photochemistry; Aqueous dynamics; Binocular vision',
      'Ocular biochemistry | Cornea; Lens; Retina',
      'Ocular pathology | Common lesions; Specimen handling',
      'Ocular microbiology | Bacteria; Fungi; Viruses; Parasites',
      'Immunology of the eye | Immune privilege; Hypersensitivity',
      'Genetics in ophthalmology | Inheritance; Counselling',
      'Ocular pharmacology | Drug delivery; Glaucoma, anti-infective and anti-VEGF drugs'
    ]],
    ['oph-optics', 'Optics and refraction', 1, 'Light, lenses and correcting vision.', [
      'Physical and geometric optics | Refraction; Prisms; Aberrations',
      'Myopia, hypermetropia and astigmatism | Types; Correction; Myopia control',
      'Retinoscopy and subjective refraction | Technique; Cycloplegia',
      'Accommodation and presbyopia | Anomalies; Correction',
      'Spectacles and contact lenses | Lens types; Fitting; Complications',
      'Refractive surgery | Screening; Procedures; Ectasia',
      'Low vision and rehabilitation | Aids; Assessment',
      'Optical instruments | Ophthalmoscopes; Slit lamp; Lensmeter; Keratometer'
    ]],
    ['oph-invest', 'Examination and investigations', 1, 'Testing the eye.', [
      'Visual acuity, colour vision and contrast | Charts; Tests',
      'Slit lamp examination, tonometry and gonioscopy | Methods; Grading',
      'Fundus examination | Direct; Indirect; Drawing',
      'Visual fields and perimetry | Patterns; Reading reports',
      'OCT, angiography and ocular ultrasound | Interpretation',
      'Corneal topography, biometry and specular microscopy | Uses; Pitfalls',
      'Electrophysiology of the eye | ERG; EOG; VEP'
    ]],
    ['oph-anterior', 'Anterior segment and adnexa', 2, 'Lids to lens.', [
      'Disorders of the eyelids | Ptosis; Entropion; Ectropion; Tumours',
      'Lacrimal system and dry eye | Obstruction; DCR; Tear film',
      'Diseases of the conjunctiva | Conjunctivitis; Trachoma; Pterygium; Surface tumours',
      'Diseases of the sclera | Episcleritis; Scleritis',
      'Infective keratitis | Bacterial; Fungal; Viral; Acanthamoeba',
      'Corneal dystrophies, degenerations and ectasia | Keratoconus; Cross linking',
      'Keratoplasty and eye banking | Penetrating and lamellar; Rejection',
      'Cataract evaluation and lens power calculation | Types; Biometry; Formulae',
      'Cataract surgery and its complications | Phacoemulsification; Small incision surgery; Posterior capsule problems',
      'Lens subluxation and congenital cataract | Causes; Amblyopia risk'
    ]],
    ['oph-glaucoma', 'Glaucoma', 2, 'Types, testing and treatment.', [
      'Open angle glaucoma | Risk; Disc; Fields; Target pressure',
      'Angle closure disease | Mechanisms; Acute attack; Iridotomy',
      'Secondary glaucomas | Lens, inflammation, steroid and neovascular causes',
      'Congenital and paediatric glaucoma | Signs; Surgery',
      'Glaucoma lasers and surgery | Trabeculectomy; Drainage devices; Complications'
    ]],
    ['oph-retina', 'Uvea, retina and vitreous', 2, 'Posterior segment disease.', [
      'Anterior uveitis | Causes; Work up; Treatment',
      'Intermediate, posterior and pan uveitis | Tuberculosis; Toxoplasmosis; Vogt-Koyanagi-Harada disease',
      'Endophthalmitis | Postoperative; Traumatic; Endogenous',
      'Diabetic retinopathy | Grading; Macular oedema; Laser and anti-VEGF',
      'Retinal vascular occlusions and hypertensive retinopathy | Artery and vein occlusion',
      'Age related macular degeneration and macular disorders | Dry and wet; Macular hole; Central serous disease',
      'Retinal detachment | Types; Surgery',
      'Vitreous haemorrhage and vitreoretinal surgery | Causes; Vitrectomy',
      'Retinal dystrophies | Retinitis pigmentosa; Stargardt disease',
      'Retinopathy of prematurity | Screening; Treatment'
    ]],
    ['oph-neuro', 'Neuro-ophthalmology, strabismus, orbit and others', 3, 'Nerves, muscles, orbit, trauma and tumours.', [
      'Optic nerve disorders | Neuritis; Ischaemic neuropathy; Papilloedema; Atrophy',
      'Visual pathway and pupils | Field localisation; Pupil abnormalities',
      'Ocular motor nerve palsies and nystagmus | Third, fourth and sixth nerves',
      'Strabismus | Assessment; Comitant and incomitant; Surgery',
      'Amblyopia and paediatric ophthalmology | Screening; Occlusion; Leukocoria',
      'Orbital disorders and thyroid eye disease | Proptosis; Cellulitis; Tumours',
      'Ocular oncology | Retinoblastoma; Melanoma; Surface and lid tumours',
      'Ocular trauma and chemical injury | Open and closed globe; Emergency care'
    ]],
    ['oph-systemic', 'Systemic disease and the eye', 3, 'Eye signs of general disease.', [
      'Eye in diabetes, hypertension and vascular disease | Screening; Referral',
      'Immune and rheumatic disorders of the eye | Arthritis; Sjogren; Vasculitis; Ocular surface allergy',
      'HIV, tuberculosis and other infections affecting the eye | Manifestations; Treatment',
      'Neurological, endocrine and metabolic disease and the eye | Multiple sclerosis; Wilson disease',
      'Drug induced eye disease and nutritional disorders | Monitoring; Vitamin A deficiency'
    ]],
    ['oph-community', 'Community ophthalmology and recent advances', 3, 'Public health and research.', [
      'Epidemiology of blindness and visual impairment | Definitions; Causes; Surveys',
      'National programme for control of blindness and visual impairment | Targets; Services; Camps',
      'Research methods, statistics and ethics | Thesis; Consent',
      'Recent advances in ophthalmology | Where to follow evidence'
    ]],
    ['oph-practical', 'Clinical and practical examination', 3, 'Cases, spotters and viva.', [
      'Long and short cases in ophthalmology | History; Examination; Diagnosis',
      'Fundus cases | Drawing; Description',
      'Refraction case | Retinoscopy to prescription',
      'Instruments, drugs and histopathology spotters | Identification; Uses',
      'Reading scans, fields and diagnostic charts | OCT; Ultrasound; CT; MRI; Fields'
    ]]
  ]
  if (typeof module !== 'undefined') module.exports = rows
  else window.SyllabusOphthalmology = rows
})()
